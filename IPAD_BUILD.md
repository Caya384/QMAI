# QMAI iPad/iOS 适配版

这份源码已经直接在 QMAI 3.2.2 上加入 Tauri 2 的 iOS 适配层，不需要再手动覆盖补丁。

## 已完成的适配

- 增加 Tauri mobile library crate (`staticlib` / `cdylib` / `rlib`) 和 `mobile_entry_point`。
- 保持 Windows/macOS/Linux 桌面入口不变。
- 将以下桌面依赖限制到 desktop target：LanceDB/Arrow、notify、keepawake、which/toml、single-instance、updater、Tokio child process/network/time。
- iPad 上为 Claude Code CLI、Codex CLI、Cursor CLI、stdio MCP 提供明确的“不支持”实现，避免应用因为子进程功能无法启动。
- iPad 文件监听器降级为空队列；QMAI 自己的写入/保存仍然工作。
- iPad 向量库改为项目内 `.qmai/mobile-vectors.json`，保持原来的 `vector_*` Tauri command API。
- iOS 文档选择器返回的 `file://` URI 会在 Rust IPC 边界统一转换为普通文件路径。
- iPad 新项目固定放在 Tauri `app_data_dir()/projects`，不会再使用 Windows 的 `D:\\QM-BOOK`。
- iPad 恢复桌面 QMAI 备份时，会自动把备份中的项目路径映射到应用自己的项目目录。
- 桌面 capability 与 iOS capability 分离，iOS 不再加载 updater 权限。
- 增加 `tauri.ios.conf.json` 和 iOS Simulator GitHub Actions 编译检查。
- 小屏/竖屏首次启动时自动折叠文件侧栏，并加入基础触控优化。

## iPad 版主动禁用的能力

以下功能依赖“桌面操作系统可以启动任意子进程/访问 Finder”的前提，iPadOS 无法原样实现：

- Claude Code 本地 CLI
- Codex 本地 CLI / app-server
- Cursor 本地 agent / cursor-api-proxy
- stdio MCP
- 任意外部目录的持续文件监听
- 在 Finder 中定位应用私有项目文件
- Tauri 桌面 updater

网络 API 型模型（OpenAI/Anthropic/兼容 API 等）仍是 iPad 的主要 AI 运行方式。

## 真正生成 iOS 工程

Tauri 的 iOS CLI 只能在 macOS + Xcode 上运行：

```bash
npm ci
npm run typecheck
npm run build
npm run ios:init
npm run ios:dev:open
```

也可以先编译 iOS Simulator：

```bash
npm run ios:simulator
```

## 实机 iPad

在 Xcode 中打开生成的工程后，到 **Signing & Capabilities**：

1. 开启 Automatically manage signing。
2. Team 选择你自己的 Apple ID / Developer Team。
3. 如果 `com.qingmuai.writer` 与你的 Apple 账号已有标识冲突，请把 `src-tauri/tauri.conf.json` 的 identifier 改成你自己的唯一反向域名。
4. 连接 iPad，选择该设备后运行。

最终 IPA 必须由 Apple 代码签名；源码本身无法替代你的 Apple 签名身份。

## CI

`.github/workflows/ipad-ios.yml` 可在 GitHub macOS runner 上自动执行：

- npm ci
- TypeScript typecheck
- Vite build
- `tauri ios init`
- iOS Simulator build

它不需要你的 Apple 签名，适合先验证代码兼容性。
