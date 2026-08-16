import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const root = process.cwd()

const requiredFiles = [
  "public/manifest.webmanifest",
  "public/sw.js",
  "public/icons/qmai-180.png",
  "public/icons/qmai-192.png",
  "public/icons/qmai-512.png",
  "public/icons/qmai-maskable-512.png",
  "src/lib/pwa.ts",
  "src/lib/web-file-system.ts",
  "src/lib/web-store.ts",
]

const requiredContent = [
  {
    file: "vite.config.ts",
    checks: [
      { label: "GitHub Pages base path", pattern: /base:\s*isGitHubPages\s*\?\s*["']\/QMAI\/["']\s*:\s*["']\/["']/ },
      { label: "GITHUB_PAGES flag", pattern: /process\.env\.GITHUB_PAGES\s*===\s*["']true["']/ },
    ],
  },
  {
    file: ".github/workflows/pages.yml",
    checks: [
      { label: "official Pages deploy action", pattern: /actions\/deploy-pages@/ },
      { label: "Pages artifact upload action", pattern: /actions\/upload-pages-artifact@/ },
      { label: "Pages configure action", pattern: /actions\/configure-pages@/ },
      { label: "dist artifact path", pattern: /path:\s*dist/ },
    ],
    forbidden: [
      { label: "gh-pages branch publishing", pattern: /gh-pages|peaceirisgh-pages|JamesIves\/github-pages-deploy-action/ },
    ],
  },
  {
    file: "src/commands/fs.ts",
    checks: [
      { label: "Tauri runtime guard", pattern: /!\s*isTauri\(\)/ },
      { label: "Web IndexedDB filesystem fallback", pattern: /web-file-system/ },
    ],
  },
  {
    file: "src/lib/llm-client.ts",
    checks: [
      { label: "local CLI provider guard", pattern: /isLocalCliProvider\(runtimeConfig\.provider\)\s*&&\s*!\s*isTauri\(\)/ },
    ],
  },
  {
    file: "src/lib/mcp/transport/stdio.ts",
    checks: [
      { label: "stdio MCP desktop-only guard", pattern: /!\s*isTauri\(\)/ },
    ],
  },
]

const errors = []

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    errors.push(`Missing required Web/PWA file: ${file}`)
  }
}

for (const entry of requiredContent) {
  const path = join(root, entry.file)
  if (!existsSync(path)) {
    errors.push(`Missing file for Web/PWA guard check: ${entry.file}`)
    continue
  }
  const content = readFileSync(path, "utf8")
  for (const check of entry.checks ?? []) {
    if (!check.pattern.test(content)) {
      errors.push(`Missing ${check.label} in ${entry.file}`)
    }
  }
  for (const check of entry.forbidden ?? []) {
    if (check.pattern.test(content)) {
      errors.push(`Forbidden ${check.label} found in ${entry.file}`)
    }
  }
}

if (errors.length > 0) {
  console.error("Web/PWA guard check failed:")
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log("Web/PWA guard check passed.")
