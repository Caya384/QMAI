pub mod backup;

#[cfg(desktop)]
pub mod claude_cli;
#[cfg(mobile)]
#[path = "mobile/claude_cli.rs"]
pub mod claude_cli;

#[cfg(desktop)]
mod cli_resolver;

#[cfg(desktop)]
pub mod codex_cli;
#[cfg(mobile)]
#[path = "mobile/codex_cli.rs"]
pub mod codex_cli;

#[cfg(desktop)]
pub mod cursor_cli;
#[cfg(mobile)]
#[path = "mobile/cursor_cli.rs"]
pub mod cursor_cli;

pub mod extract_images;

#[cfg(desktop)]
pub mod file_sync;
#[cfg(mobile)]
#[path = "mobile/file_sync.rs"]
pub mod file_sync;

pub mod fs;

#[cfg(desktop)]
pub mod local_cli_config;

#[cfg(desktop)]
pub mod mcp_stdio;
#[cfg(mobile)]
#[path = "mobile/mcp_stdio.rs"]
pub mod mcp_stdio;

pub mod mobile_paths;
pub mod project;

#[cfg(desktop)]
pub mod vectorstore;
#[cfg(mobile)]
#[path = "mobile/vectorstore.rs"]
pub mod vectorstore;

#[cfg(desktop)]
pub mod writing_wake_lock;
#[cfg(mobile)]
#[path = "mobile/writing_wake_lock.rs"]
pub mod writing_wake_lock;
