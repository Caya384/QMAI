import { isStandalonePwa, isWebRuntime } from "@/lib/platform"

export function applyPwaRuntimeClasses(): void {
  if (typeof document === "undefined") return
  document.documentElement.classList.toggle("pwa-standalone", isStandalonePwa())
  document.documentElement.classList.toggle("web-runtime", isWebRuntime())
}

export function registerServiceWorker(): void {
  applyPwaRuntimeClasses()

  if (!isWebRuntime()) return
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return

  const baseUrl = import.meta.env.BASE_URL || "/"
  const swUrl = `${baseUrl.replace(/\/?$/, "/")}sw.js`

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(swUrl).catch((error) => {
      console.warn("QMAI service worker registration failed:", error)
    })
  })
}
