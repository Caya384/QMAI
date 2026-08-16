use std::fs;

use tauri::{AppHandle, Manager};

fn hex_value(byte: u8) -> Option<u8> {
    match byte {
        b'0'..=b'9' => Some(byte - b'0'),
        b'a'..=b'f' => Some(byte - b'a' + 10),
        b'A'..=b'F' => Some(byte - b'A' + 10),
        _ => None,
    }
}

fn percent_decode(input: &str) -> String {
    let bytes = input.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' && i + 2 < bytes.len() {
            if let (Some(hi), Some(lo)) = (hex_value(bytes[i + 1]), hex_value(bytes[i + 2])) {
                out.push((hi << 4) | lo);
                i += 3;
                continue;
            }
        }
        out.push(bytes[i]);
        i += 1;
    }
    String::from_utf8_lossy(&out).into_owned()
}

/// Tauri's iOS document picker returns `file://...` URIs. The existing QMAI
/// Rust layer uses std::path, so convert those URIs to native paths at the IPC
/// boundary. Desktop paths are returned untouched.
pub fn normalize_native_path(path: &str) -> String {
    let trimmed = path.trim();
    if let Some(rest) = trimmed.strip_prefix("file://") {
        let rest = rest.strip_prefix("localhost").unwrap_or(rest);
        return percent_decode(rest);
    }
    trimmed.to_string()
}

#[tauri::command]
pub fn get_mobile_projects_dir(app: AppHandle) -> Result<String, String> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|error| format!("无法获取 iPad 应用数据目录：{error}"))?
        .join("projects");

    fs::create_dir_all(&dir)
        .map_err(|error| format!("无法创建 iPad 项目目录 '{}': {error}", dir.display()))?;

    Ok(dir.to_string_lossy().replace('\\', "/"))
}

#[cfg(test)]
mod tests {
    use super::normalize_native_path;

    #[test]
    fn decodes_ios_file_uri() {
        assert_eq!(
            normalize_native_path("file:///private/var/mobile/My%20Book.zip"),
            "/private/var/mobile/My Book.zip"
        );
    }

    #[test]
    fn leaves_desktop_path_untouched() {
        assert_eq!(normalize_native_path("D:\\QM-BOOK\\Book"), "D:\\QM-BOOK\\Book");
    }
}
