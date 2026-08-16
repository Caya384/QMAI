import type { FileNode, WikiProject } from "@/types/wiki"
import { getFileName, normalizeComparablePath, normalizePath } from "@/lib/path-utils"

const DB_NAME = "qmai-web-file-system"
const DB_VERSION = 1
const FILE_STORE = "files"
const META_STORE = "meta"
const PROJECTS_ROOT = "/qmai-projects"

interface StoredFile {
  path: string
  contents: string
  mtimeMs: number
}

interface StoredDirectory {
  path: string
  mtimeMs: number
}

type StoredEntry = StoredFile | StoredDirectory

function isStoredFile(entry: StoredEntry | undefined): entry is StoredFile {
  return !!entry && "contents" in entry
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(FILE_STORE)) {
        db.createObjectStore(FILE_STORE, { keyPath: "path" })
      }
      if (!db.objectStoreNames.contains(META_STORE)) {
        db.createObjectStore(META_STORE)
      }
    }
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

async function withStore<T>(
  storeName: string,
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T> | Promise<T>,
): Promise<T> {
  const db = await openDb()
  try {
    const tx = db.transaction(storeName, mode)
    const store = tx.objectStore(storeName)
    const result = await run(store)
    if (result instanceof IDBRequest) {
      return await requestToPromise(result)
    }
    return result
  } finally {
    db.close()
  }
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

function normalizeWebPath(path: string): string {
  const normalized = normalizeComparablePath(path.trim())
  if (!normalized) return "/"
  return normalized.startsWith("/") ? normalized : `/${normalized}`
}

function parentPath(path: string): string | null {
  const normalized = normalizeWebPath(path)
  if (normalized === "/") return null
  const index = normalized.lastIndexOf("/")
  return index <= 0 ? "/" : normalized.slice(0, index)
}

async function getEntry(path: string): Promise<StoredEntry | undefined> {
  return withStore<StoredEntry | undefined>(
    FILE_STORE,
    "readonly",
    (store) => store.get(normalizeWebPath(path)),
  )
}

async function putEntry(entry: StoredEntry): Promise<void> {
  await withStore(FILE_STORE, "readwrite", async (store) => {
    await requestToPromise(store.put(entry))
  })
}

export async function webCreateDirectory(path: string): Promise<void> {
  const normalized = normalizeWebPath(path)
  const now = Date.now()
  const chain: string[] = []
  let current: string | null = normalized
  while (current) {
    chain.push(current)
    current = parentPath(current)
  }
  chain.reverse()
  await withStore(FILE_STORE, "readwrite", async (store) => {
    for (const dir of chain) {
      await requestToPromise(store.put({ path: dir, mtimeMs: now }))
    }
  })
}

export async function webReadFile(path: string): Promise<string> {
  const entry = await getEntry(path)
  if (!isStoredFile(entry)) {
    throw new Error(`File not found: ${path}`)
  }
  return entry.contents
}

export async function webWriteFile(path: string, contents: string): Promise<void> {
  const normalized = normalizeWebPath(path)
  const parent = parentPath(normalized)
  if (parent) await webCreateDirectory(parent)
  await putEntry({ path: normalized, contents, mtimeMs: Date.now() })
}

export async function webWriteFileIfAbsent(path: string, contents: string): Promise<boolean> {
  if (await webFileExists(path)) return false
  await webWriteFile(path, contents)
  return true
}

export async function webDeleteFile(path: string): Promise<void> {
  await withStore(FILE_STORE, "readwrite", async (store) => {
    await requestToPromise(store.delete(normalizeWebPath(path)))
  })
}

export async function webFileExists(path: string): Promise<boolean> {
  return (await getEntry(path)) !== undefined
}

export async function webGetFileModifiedTime(path: string): Promise<number> {
  const entry = await getEntry(path)
  return entry?.mtimeMs ?? 0
}

export async function webGetFileSize(path: string): Promise<number> {
  const entry = await getEntry(path)
  return isStoredFile(entry) ? new TextEncoder().encode(entry.contents).byteLength : 0
}

export async function webGetFileMd5(path: string): Promise<string> {
  const bytes = new TextEncoder().encode(await webReadFile(path))
  const digest = await crypto.subtle.digest("SHA-256", bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")
}

export async function webReadFileAsBase64(path: string): Promise<{ base64: string; mimeType: string }> {
  const bytes = new TextEncoder().encode(await webReadFile(path))
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return { base64: btoa(binary), mimeType: "text/plain;charset=utf-8" }
}

export async function webListDirectory(
  path: string,
  includeHidden = false,
  maxDepth?: number,
): Promise<FileNode[]> {
  const root = normalizeWebPath(path)
  const entries = await withStore<StoredEntry[]>(FILE_STORE, "readonly", (store) => store.getAll())
  const rootPrefix = root === "/" ? "/" : `${root}/`
  const nodes = new Map<string, FileNode>()

  function ensureDir(dirPath: string): FileNode {
    const normalized = normalizeWebPath(dirPath)
    const existing = nodes.get(normalized)
    if (existing) return existing
    const node: FileNode = {
      name: normalized === "/" ? "/" : getFileName(normalized),
      path: normalized,
      is_dir: true,
      children: [],
    }
    nodes.set(normalized, node)
    const parent = parentPath(normalized)
    if (parent && parent.startsWith(root)) {
      ensureDir(parent).children?.push(node)
    }
    return node
  }

  ensureDir(root)
  for (const entry of entries) {
    const entryPath = normalizeWebPath(entry.path)
    if (entryPath !== root && !entryPath.startsWith(rootPrefix)) continue
    const relative = entryPath === root ? "" : entryPath.slice(rootPrefix.length)
    if (!relative) continue
    const segments = relative.split("/")
    if (maxDepth !== undefined && segments.length > maxDepth) continue
    if (!includeHidden && segments.some((segment) => segment.startsWith("."))) continue

    const parent = parentPath(entryPath)
    if (parent) ensureDir(parent)
    if ("contents" in entry) {
      nodes.set(entryPath, {
        name: getFileName(entryPath),
        path: entryPath,
        is_dir: false,
        mtimeMs: entry.mtimeMs,
        size: new TextEncoder().encode(entry.contents).byteLength,
      })
      if (parent) ensureDir(parent).children?.push(nodes.get(entryPath)!)
    } else {
      ensureDir(entryPath)
    }
  }

  function sortTree(items: FileNode[] | undefined): FileNode[] {
    return (items ?? [])
      .filter((node, index, array) => array.findIndex((candidate) => candidate.path === node.path) === index)
      .sort((a, b) => Number(b.is_dir) - Number(a.is_dir) || a.name.localeCompare(b.name))
      .map((node) => ({ ...node, children: node.is_dir ? sortTree(node.children) : undefined }))
  }

  return sortTree(nodes.get(root)?.children)
}

export async function webCreateProject(name: string, parentDir: string): Promise<WikiProject> {
  const safeName = name.trim().replace(/[\\/:*?"<>|]+/g, "-") || "QMAI Project"
  const root = normalizeWebPath(parentDir || PROJECTS_ROOT)
  const path = `${root}/${safeName}`
  await webCreateDirectory(path)
  await webCreateDirectory(`${path}/wiki`)
  await webCreateDirectory(`${path}/wiki/chapters`)
  await webCreateDirectory(`${path}/raw/sources`)
  await webCreateDirectory(`${path}/.qmai`)
  const id = `web-${normalizePath(path).replace(/[^a-zA-Z0-9]/g, "_")}`
  return { id, name: safeName, path }
}

export async function webOpenProject(path: string): Promise<WikiProject> {
  const normalized = normalizeWebPath(path)
  if (!(await webFileExists(normalized))) {
    throw new Error(`Project not found in this browser: ${path}`)
  }
  const name = getFileName(normalized) || "QMAI Project"
  const id = `web-${normalizePath(normalized).replace(/[^a-zA-Z0-9]/g, "_")}`
  return { id, name, path: normalized }
}

export async function webCopyFile(source: string, destination: string): Promise<void> {
  await webWriteFile(destination, await webReadFile(source))
}

export async function webCopyDirectory(source: string, destination: string): Promise<string[]> {
  const files = await webListDirectory(source, true)
  const copied: string[] = []
  async function copyNode(node: FileNode) {
    const rel = normalizeWebPath(node.path).slice(normalizeWebPath(source).length).replace(/^\/+/, "")
    const target = `${normalizeWebPath(destination)}/${rel}`
    if (node.is_dir) {
      await webCreateDirectory(target)
      for (const child of node.children ?? []) await copyNode(child)
    } else {
      await webWriteFile(target, await webReadFile(node.path))
      copied.push(target)
    }
  }
  for (const node of files) await copyNode(node)
  return copied
}

export function getWebProjectsDir(): string {
  return PROJECTS_ROOT
}

export async function exportWebSnapshot(): Promise<Record<string, unknown>> {
  const [files, meta] = await Promise.all([
    withStore<StoredEntry[]>(FILE_STORE, "readonly", (store) => store.getAll()),
    withStore<[string, unknown][]>(META_STORE, "readonly", async (store) => {
      const keys = await requestToPromise(store.getAllKeys())
      const pairs: [string, unknown][] = []
      for (const key of keys) {
        if (typeof key === "string") pairs.push([key, await requestToPromise(store.get(key))])
      }
      return pairs
    }),
  ])
  return { version: 1, createdAt: new Date().toISOString(), files, meta: Object.fromEntries(meta) }
}

export async function importWebSnapshot(snapshot: unknown): Promise<void> {
  const parsed = snapshot as { files?: StoredEntry[]; meta?: Record<string, unknown> }
  if (!Array.isArray(parsed.files)) throw new Error("Invalid QMAI web backup")
  const db = await openDb()
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([FILE_STORE, META_STORE], "readwrite")
      tx.onerror = () => reject(tx.error)
      tx.oncomplete = () => resolve()
      const files = tx.objectStore(FILE_STORE)
      const meta = tx.objectStore(META_STORE)
      files.clear()
      meta.clear()
      for (const entry of parsed.files ?? []) files.put(entry)
      if (parsed.meta) {
        for (const [key, value] of Object.entries(parsed.meta)) meta.put(value, key)
      }
    })
  } finally {
    db.close()
  }
}

export async function webStoreGet<T>(key: string): Promise<T | undefined> {
  return withStore<T | undefined>(META_STORE, "readonly", (store) => store.get(key))
}

export async function webStoreSet(key: string, value: unknown): Promise<void> {
  await withStore(META_STORE, "readwrite", async (store) => {
    await requestToPromise(store.put(value, key))
  })
}

export async function webStoreDelete(key: string): Promise<boolean> {
  const existed = await webStoreGet(key)
  await withStore(META_STORE, "readwrite", async (store) => {
    await requestToPromise(store.delete(key))
  })
  return existed !== undefined
}

export async function webStoreEntries<T>(): Promise<Array<[string, T]>> {
  return withStore<Array<[string, T]>>(META_STORE, "readonly", async (store) => {
    const keys = await requestToPromise(store.getAllKeys())
    const entries: Array<[string, T]> = []
    for (const key of keys) {
      if (typeof key === "string") entries.push([key, await requestToPromise(store.get(key))])
    }
    return entries
  })
}
