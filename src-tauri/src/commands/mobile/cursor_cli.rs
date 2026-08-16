use serde::Serialize;
use tauri::State;

#[derive(Default)]
pub struct CursorProxyState;

#[derive(Serialize)]
pub struct DetectResult {
    installed: bool,
    version: Option<String>,
    path: Option<String>,
    model: Option<String>,
    error: Option<String>,
}

#[derive(Serialize)]
pub struct ProxyStatus {
    healthy: bool,
    base_url: String,
    managed: bool,
    error: Option<String>,
}

fn unsupported() -> String {
    "iPadOS 不允许 QMAI 启动 Cursor agent/cursor-api-proxy；请改用网络 API 模型。".to_string()
}

#[tauri::command]
pub async fn cursor_cli_detect() -> Result<DetectResult, String> {
    Ok(DetectResult {
        installed: false,
        version: None,
        path: None,
        model: None,
        error: Some(unsupported()),
    })
}

#[tauri::command]
pub async fn cursor_proxy_status(
    state: State<'_, CursorProxyState>,
) -> Result<ProxyStatus, String> {
    let _ = state;
    Ok(ProxyStatus {
        healthy: false,
        base_url: String::new(),
        managed: false,
        error: Some(unsupported()),
    })
}

#[tauri::command]
pub async fn cursor_proxy_ensure(
    state: State<'_, CursorProxyState>,
    force_restart: Option<bool>,
) -> Result<ProxyStatus, String> {
    let _ = (state, force_restart);
    Err(unsupported())
}

#[tauri::command]
pub async fn cursor_proxy_stop(
    state: State<'_, CursorProxyState>,
) -> Result<(), String> {
    let _ = state;
    Ok(())
}
