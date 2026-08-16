type DirectoryPickerWindow = Window & {
  showDirectoryPicker?: () => Promise<FileSystemDirectoryHandle>
}

export function isTauri(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window
}

export function isIOSLike(): boolean {
  if (typeof navigator === "undefined") return false
  return /iPad|iPhone|iPod/i.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
}

export function isMobileTauri(): boolean {
  return isTauri() && isIOSLike()
}

export function supportsDirectoryPicker(): boolean {
  return typeof window !== "undefined" && typeof (window as DirectoryPickerWindow).showDirectoryPicker === "function"
}

/**
 * iOS Tauri document dialogs return file:// URIs while the QMAI command layer
 * historically expects normal paths. Rust also normalizes these URIs, so this
 * helper is mainly for frontend path comparisons and filenames.
 */
export function normalizeNativeDialogPath(path: string): string {
  if (!path.startsWith("file://")) return path
  try {
    return decodeURIComponent(new URL(path).pathname)
  } catch {
    return path.replace(/^file:\/\//, "")
  }
}

export async function pickDirectory(): Promise<string | null> {
  if (isMobileTauri()) {
    // The official Tauri dialog plugin does not support folder picking on iOS.
    // Mobile projects use the app-owned project directory instead.
    return null
  }

  if (isTauri()) {
    const { open } = await import("@tauri-apps/plugin-dialog")
    const selected = await open({
      directory: true,
      multiple: false,
      title: "选择文件夹",
    })
    return typeof selected === "string" ? normalizeNativeDialogPath(selected) : null
  }

  if (supportsDirectoryPicker()) {
    try {
      const pickerWindow = window as DirectoryPickerWindow
      const handle = await pickerWindow.showDirectoryPicker?.()
      return handle?.name ?? null
    } catch (err) {
      if ((err as DOMException).name === "AbortError") {
        return null
      }
      throw err
    }
  }

  return window.prompt("请输入文件夹路径：")
}
