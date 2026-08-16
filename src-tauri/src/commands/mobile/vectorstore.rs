use std::cmp::Ordering;
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::{Mutex, OnceLock};

use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct VectorSearchResult {
    pub page_id: String,
    pub score: f32,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct ChunkSearchResult {
    pub chunk_id: String,
    pub page_id: String,
    pub chunk_index: u32,
    pub chunk_text: String,
    pub heading_path: String,
    pub score: f32,
}

#[derive(Debug, Deserialize)]
pub struct ChunkUpsertInput {
    pub chunk_index: u32,
    pub chunk_text: String,
    pub heading_path: String,
    pub embedding: Vec<f32>,
}

#[derive(Debug, Default, Serialize, Deserialize)]
struct MobileVectorDb {
    pages: BTreeMap<String, Vec<f32>>,
    chunks: Vec<StoredChunk>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
struct StoredChunk {
    chunk_id: String,
    page_id: String,
    chunk_index: u32,
    chunk_text: String,
    heading_path: String,
    embedding: Vec<f32>,
}

static DB_LOCK: OnceLock<Mutex<()>> = OnceLock::new();

fn db_lock() -> &'static Mutex<()> {
    DB_LOCK.get_or_init(|| Mutex::new(()))
}

fn db_path(project_path: &str) -> PathBuf {
    Path::new(project_path).join(".qmai").join("mobile-vectors.json")
}

fn validate_page_id(page_id: &str) -> Result<(), String> {
    if page_id.is_empty() || page_id.len() > 256 {
        return Err("Invalid page_id: empty or too long".to_string());
    }
    if !page_id
        .chars()
        .all(|c| c.is_alphanumeric() || c == '-' || c == '_' || c == '.')
    {
        return Err(format!(
            "Invalid page_id: contains disallowed characters: {page_id}"
        ));
    }
    Ok(())
}

fn load_db(project_path: &str) -> Result<MobileVectorDb, String> {
    let path = db_path(project_path);
    if !path.exists() {
        return Ok(MobileVectorDb::default());
    }
    let bytes = fs::read(&path)
        .map_err(|error| format!("读取 iPad 向量索引 '{}' 失败：{error}", path.display()))?;
    serde_json::from_slice(&bytes)
        .map_err(|error| format!("解析 iPad 向量索引 '{}' 失败：{error}", path.display()))
}

fn save_db(project_path: &str, db: &MobileVectorDb) -> Result<(), String> {
    let path = db_path(project_path);
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)
            .map_err(|error| format!("创建向量目录 '{}' 失败：{error}", parent.display()))?;
    }

    let payload = serde_json::to_vec(db)
        .map_err(|error| format!("序列化 iPad 向量索引失败：{error}"))?;
    let tmp = path.with_extension("json.tmp");
    fs::write(&tmp, payload)
        .map_err(|error| format!("写入临时向量索引 '{}' 失败：{error}", tmp.display()))?;

    if path.exists() {
        let _ = fs::remove_file(&path);
    }
    fs::rename(&tmp, &path)
        .map_err(|error| format!("提交 iPad 向量索引 '{}' 失败：{error}", path.display()))
}

fn similarity(left: &[f32], right: &[f32]) -> Option<f32> {
    if left.is_empty() || left.len() != right.len() {
        return None;
    }
    let squared_distance = left
        .iter()
        .zip(right)
        .map(|(a, b)| {
            let d = a - b;
            d * d
        })
        .sum::<f32>();
    Some(1.0 / (1.0 + squared_distance.sqrt()))
}

fn descending_score(a: f32, b: f32) -> Ordering {
    b.partial_cmp(&a).unwrap_or(Ordering::Equal)
}

#[tauri::command]
pub async fn vector_upsert(
    project_path: String,
    page_id: String,
    embedding: Vec<f32>,
) -> Result<(), String> {
    validate_page_id(&page_id)?;
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    let mut db = load_db(&project_path)?;
    db.pages.insert(page_id, embedding);
    save_db(&project_path, &db)
}

#[tauri::command]
pub async fn vector_search(
    project_path: String,
    query_embedding: Vec<f32>,
    top_k: usize,
) -> Result<Vec<VectorSearchResult>, String> {
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    let db = load_db(&project_path)?;
    let mut results = db
        .pages
        .iter()
        .filter_map(|(page_id, embedding)| {
            similarity(embedding, &query_embedding).map(|score| VectorSearchResult {
                page_id: page_id.clone(),
                score,
            })
        })
        .collect::<Vec<_>>();
    results.sort_by(|a, b| descending_score(a.score, b.score));
    results.truncate(top_k);
    Ok(results)
}

#[tauri::command]
pub async fn vector_delete(project_path: String, page_id: String) -> Result<(), String> {
    validate_page_id(&page_id)?;
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    let mut db = load_db(&project_path)?;
    db.pages.remove(&page_id);
    save_db(&project_path, &db)
}

#[tauri::command]
pub async fn vector_count(project_path: String) -> Result<usize, String> {
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    Ok(load_db(&project_path)?.pages.len())
}

#[tauri::command]
pub async fn vector_upsert_chunks(
    project_path: String,
    page_id: String,
    chunks: Vec<ChunkUpsertInput>,
) -> Result<(), String> {
    validate_page_id(&page_id)?;
    if chunks.is_empty() {
        return Ok(());
    }

    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    let mut db = load_db(&project_path)?;
    db.chunks.retain(|item| item.page_id != page_id);

    for chunk in chunks {
        db.chunks.push(StoredChunk {
            chunk_id: format!("{}#{}", page_id, chunk.chunk_index),
            page_id: page_id.clone(),
            chunk_index: chunk.chunk_index,
            chunk_text: chunk.chunk_text,
            heading_path: chunk.heading_path,
            embedding: chunk.embedding,
        });
    }

    save_db(&project_path, &db)
}

#[tauri::command]
pub async fn vector_search_chunks(
    project_path: String,
    query_embedding: Vec<f32>,
    top_k: usize,
) -> Result<Vec<ChunkSearchResult>, String> {
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    let db = load_db(&project_path)?;
    let mut results = db
        .chunks
        .iter()
        .filter_map(|chunk| {
            similarity(&chunk.embedding, &query_embedding).map(|score| ChunkSearchResult {
                chunk_id: chunk.chunk_id.clone(),
                page_id: chunk.page_id.clone(),
                chunk_index: chunk.chunk_index,
                chunk_text: chunk.chunk_text.clone(),
                heading_path: chunk.heading_path.clone(),
                score,
            })
        })
        .collect::<Vec<_>>();
    results.sort_by(|a, b| descending_score(a.score, b.score));
    results.truncate(top_k);
    Ok(results)
}

#[tauri::command]
pub async fn vector_delete_page(project_path: String, page_id: String) -> Result<(), String> {
    validate_page_id(&page_id)?;
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    let mut db = load_db(&project_path)?;
    db.chunks.retain(|item| item.page_id != page_id);
    save_db(&project_path, &db)
}

#[tauri::command]
pub async fn vector_count_chunks(project_path: String) -> Result<usize, String> {
    let _guard = db_lock().lock().map_err(|_| "iPad 向量索引锁已损坏".to_string())?;
    Ok(load_db(&project_path)?.chunks.len())
}

#[tauri::command]
pub async fn vector_legacy_row_count(project_path: String) -> Result<usize, String> {
    let _ = project_path;
    Ok(0)
}

#[tauri::command]
pub async fn vector_drop_legacy(project_path: String) -> Result<(), String> {
    let _ = project_path;
    Ok(())
}
