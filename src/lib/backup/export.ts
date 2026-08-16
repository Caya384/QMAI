import { invoke } from "@tauri-apps/api/core"
import { isTauri, normalizeNativeDialogPath } from "@/lib/platform"
import { exportWebSnapshot } from "@/lib/web-file-system"
import type {
  BackupExportOptions,
  ExportParams,
  ExportResult,
  BackupProgressCallback,
} from "./types"

const LS_PREFIXES = ["qmai", "lk-"]
const SENSITIVE_STORAGE_KEY = /(api[_-]?key|token|secret|password|fingerprint)/i

function downloadJson(filename: string, payload: unknown): number {
  const json = JSON.stringify(payload, null, 2)
  const blob = new Blob([json], { type: "application/json;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
  return new TextEncoder().encode(json).byteLength
}

function collectLocalStorage(includeCredentials: boolean): Record<string, string> {
  const data: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (!key) continue
    if (LS_PREFIXES.some((prefix) => key.startsWith(prefix))) {
      if (!includeCredentials && SENSITIVE_STORAGE_KEY.test(key)) continue
      const value = localStorage.getItem(key)
      if (value !== null) {
        data[key] = value
      }
    }
  }
  return data
}

export async function exportBackup(
  options: BackupExportOptions,
  onProgress?: BackupProgressCallback,
): Promise<ExportResult> {
  const now = new Date()
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`
  const defaultName = `qmai-backup-${dateStr}.zip`

  if (!isTauri()) {
    onProgress?.({ operation: "export", stage: "collect", current: 0, total: 1, message: "Collecting browser data" })
    const localStorageData = options.includeUiPreferences
      ? collectLocalStorage(options.includeCredentials)
      : {}
    const snapshot = await exportWebSnapshot()
    const fileCount = Array.isArray((snapshot as { files?: unknown[] }).files)
      ? ((snapshot as { files?: unknown[] }).files ?? []).length
      : 0
    const totalSize = downloadJson(defaultName.replace(/\.zip$/i, ".qmai-backup.json"), {
      backupVersion: 1,
      createdAt: now.toISOString(),
      appVersion: typeof __APP_VERSION__ === "string" ? __APP_VERSION__ : "web",
      contents: {
        globalConfig: options.includeGlobalConfig,
        uiPreferences: options.includeUiPreferences,
        credentials: options.includeCredentials,
      },
      webSnapshot: snapshot,
      localStorageData,
      selectedProjects: options.projects,
    })
    onProgress?.({ operation: "export", stage: "done", current: 1, total: 1, message: "Browser backup exported" })
    return { success: true, warnings: [], fileCount, totalSize, error: null }
  }

  const { save } = await import("@tauri-apps/plugin-dialog")
  const savePath = await save({
    defaultPath: defaultName,
    filters: [{ name: "ZIP 备份文件", extensions: ["zip"] }],
  })

  if (!savePath) {
    return {
      success: false,
      warnings: [],
      fileCount: 0,
      totalSize: 0,
      error: "用户取消了导出",
    }
  }

  const normalizedSavePath = normalizeNativeDialogPath(savePath)

  const localStorageData = options.includeUiPreferences
    ? collectLocalStorage(options.includeCredentials)
    : {}

  const params: ExportParams = {
    savePath: normalizedSavePath,
    includeGlobalConfig: options.includeGlobalConfig,
    includeUiPreferences: options.includeUiPreferences,
    includeCredentials: options.includeCredentials,
    localStorageData,
    projects: options.projects,
  }

  const { listen } = await import("@tauri-apps/api/event")
  let unlisten: (() => void) | undefined
  try {
    if (onProgress) {
      unlisten = await listen("backup-progress", (event) => {
        onProgress(event.payload as never)
      })
    }

    const result = await invoke<ExportResult>("export_backup", { params })
    return result
  } finally {
    unlisten?.()
  }
}
