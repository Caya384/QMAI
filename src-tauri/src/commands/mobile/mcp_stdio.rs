use serde_json::Value;
use tauri::State;

#[derive(Default)]
pub struct McpStdioState;

fn unsupported() -> String {
    "iPadOS 不允许应用启动任意 MCP stdio 子进程；移动版已禁用本地 stdio MCP。".to_string()
}

#[tauri::command]
pub async fn mcp_stdio_spawn(
    state: State<'_, McpStdioState>,
    options: Value,
) -> Result<u32, String> {
    let _ = (state, options);
    Err(unsupported())
}

#[tauri::command]
pub async fn mcp_stdio_write(
    state: State<'_, McpStdioState>,
    pid: u32,
    data: String,
) -> Result<(), String> {
    let _ = (state, pid, data);
    Err(unsupported())
}

#[tauri::command]
pub async fn mcp_stdio_read(
    state: State<'_, McpStdioState>,
    pid: u32,
    timeout_ms: Option<u64>,
) -> Result<Option<String>, String> {
    let _ = (state, pid, timeout_ms);
    Err(unsupported())
}

#[tauri::command]
pub async fn mcp_stdio_kill(
    state: State<'_, McpStdioState>,
    pid: u32,
) -> Result<(), String> {
    let _ = (state, pid);
    Ok(())
}
