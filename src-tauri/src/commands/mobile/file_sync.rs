use std::path::Path;

use serde::{Deserialize, Serialize};
use serde_json::Value;
use tauri::{AppHandle, State};

#[derive(Default)]
pub struct FileSyncState;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub enum FileChangeKind {
    Created,
    Modified,
    Deleted,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub enum FileChangeStatus {
    Pending,
    Processing,
    Done,
    Failed,
    Superseded,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileChangeTask {
    id: String,
    project_id: String,
    path: String,
    kind: FileChangeKind,
    status: FileChangeStatus,
    hash_before: Option<String>,
    hash_after: Option<String>,
    size: Option<u64>,
    mtime_ms: Option<i64>,
    created_at: i64,
    updated_at: i64,
    retry_count: u32,
    error: Option<String>,
    needs_rerun: bool,
}

#[derive(Debug, Default, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileChangeQueue {
    version: u32,
    tasks: Vec<FileChangeTask>,
}

#[derive(Debug, Default, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileChangeRescanResult {
    queue: FileChangeQueue,
    changed_tasks: Vec<FileChangeTask>,
}

// iOS applications cannot watch arbitrary external directories persistently.
// QMAI still observes its own writes through the frontend mutation events, so
// these commands intentionally degrade to an empty queue rather than failing.
#[tauri::command]
pub fn start_project_file_watcher(
    app: AppHandle,
    state: State<FileSyncState>,
    project_id: String,
    project_path: String,
    source_watch_config: Option<Value>,
) -> Result<FileChangeQueue, String> {
    let _ = (app, state, project_id, project_path, source_watch_config);
    Ok(FileChangeQueue::default())
}

#[tauri::command]
pub fn stop_project_file_watcher(state: State<FileSyncState>) -> Result<(), String> {
    let _ = state;
    Ok(())
}

#[tauri::command]
pub fn rescan_project_files(
    app: AppHandle,
    project_id: String,
    project_path: String,
    source_watch_config: Option<Value>,
) -> Result<FileChangeRescanResult, String> {
    let _ = (app, project_id, project_path, source_watch_config);
    Ok(FileChangeRescanResult::default())
}

#[tauri::command]
pub fn get_file_change_queue(project_path: String) -> Result<FileChangeQueue, String> {
    let _ = project_path;
    Ok(FileChangeQueue::default())
}

#[tauri::command]
pub fn retry_file_change_task(
    app: AppHandle,
    project_id: String,
    project_path: String,
    task_id: String,
) -> Result<FileChangeQueue, String> {
    let _ = (app, project_id, project_path, task_id);
    Ok(FileChangeQueue::default())
}

#[tauri::command]
pub fn ignore_file_change_task(
    app: AppHandle,
    project_id: String,
    project_path: String,
    task_id: String,
) -> Result<FileChangeQueue, String> {
    let _ = (app, project_id, project_path, task_id);
    Ok(FileChangeQueue::default())
}

pub fn mark_app_write_path(path: &Path) {
    let _ = path;
}
