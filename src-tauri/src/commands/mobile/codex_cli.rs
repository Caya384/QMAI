use serde::Serialize;
use tauri::{AppHandle, State};

#[derive(Default)]
pub struct CodexAppServerState;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AppServerStartResult {
    generation: u64,
    cwd: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DetectResult {
    installed: bool,
    version: Option<String>,
    path: Option<String>,
    model: Option<String>,
    app_server_ready: bool,
    dynamic_tools_ready: bool,
    models: Vec<String>,
    error: Option<String>,
}

fn unsupported() -> String {
    "iPadOS 不允许 QMAI 启动本机 Codex CLI/app-server；请改用网络 API 模型。".to_string()
}

#[tauri::command]
pub async fn codex_cli_detect() -> Result<DetectResult, String> {
    Ok(DetectResult {
        installed: false,
        version: None,
        path: None,
        model: None,
        app_server_ready: false,
        dynamic_tools_ready: false,
        models: Vec::new(),
        error: Some(unsupported()),
    })
}

#[tauri::command]
pub async fn codex_app_server_start(
    app: AppHandle,
    state: State<'_, CodexAppServerState>,
) -> Result<AppServerStartResult, String> {
    let _ = (app, state);
    Err(unsupported())
}

#[tauri::command]
pub async fn codex_app_server_write(
    state: State<'_, CodexAppServerState>,
    generation: u64,
    data: String,
) -> Result<(), String> {
    let _ = (state, generation, data);
    Err(unsupported())
}

#[tauri::command]
pub async fn codex_app_server_stop(
    state: State<'_, CodexAppServerState>,
) -> Result<(), String> {
    let _ = state;
    Ok(())
}
