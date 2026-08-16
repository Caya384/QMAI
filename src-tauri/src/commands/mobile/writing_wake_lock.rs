use tauri::State;

#[derive(Default)]
pub struct WritingWakeLockManager;

#[tauri::command]
pub async fn acquire_writing_wake_lock(
    state: State<'_, WritingWakeLockManager>,
) -> Result<String, String> {
    let _ = state;
    // Native keepawake is desktop-only. Returning a token keeps the existing
    // frontend lifecycle intact; iOS itself controls background execution.
    Ok(format!("ipad-noop-{}", uuid::Uuid::new_v4()))
}

#[tauri::command]
pub async fn release_writing_wake_lock(
    token: String,
    state: State<'_, WritingWakeLockManager>,
) -> Result<(), String> {
    let _ = (token, state);
    Ok(())
}
