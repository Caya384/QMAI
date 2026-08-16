use serde::Serialize;
use serde_json::Value;
use tauri::{AppHandle, State};

#[derive(Default)]
pub struct ClaudeCliState;

#[derive(Serialize)]
pub struct DetectResult {
    installed: bool,
    version: Option<String>,
    path: Option<String>,
    model: Option<String>,
    error: Option<String>,
}

fn unsupported() -> String {
    "iPadOS 不允许 QMAI 启动本机 Claude Code CLI；请在设置中选择 Anthropic、OpenAI 或其他网络 API 模型。".to_string()
}

#[tauri::command]
pub async fn claude_cli_detect() -> Result<DetectResult, String> {
    Ok(DetectResult {
        installed: false,
        version: None,
        path: None,
        model: None,
        error: Some(unsupported()),
    })
}

#[tauri::command]
pub async fn claude_cli_spawn(
    app: AppHandle,
    state: State<'_, ClaudeCliState>,
    stream_id: String,
    model: String,
    messages: Vec<Value>,
    isolate_local_config: bool,
) -> Result<(), String> {
    let _ = (app, state, stream_id, model, messages, isolate_local_config);
    Err(unsupported())
}

#[tauri::command]
pub async fn claude_cli_kill(
    state: State<'_, ClaudeCliState>,
    stream_id: String,
) -> Result<(), String> {
    let _ = (state, stream_id);
    Ok(())
}
