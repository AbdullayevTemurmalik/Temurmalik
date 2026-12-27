pub mod assets;
pub mod i18n;
pub mod links;
pub mod metrics;
pub mod security;

use std::fs;
use std::path::{Path, PathBuf};

#[derive(Default)]
pub struct CheckReport {
    pub passed: usize,
    pub errors: Vec<String>,
}

impl CheckReport {
    pub fn ok(&mut self) {
        self.passed += 1;
    }

    pub fn fail(&mut self, message: impl Into<String>) {
        self.errors.push(message.into());
    }
}

/// Recursively collects files under `dir` while skipping heavy build/vendor folders.
pub fn collect_files(dir: &Path, extensions: &[&str], out: &mut Vec<PathBuf>) {
    let entries = match fs::read_dir(dir) {
        Ok(e) => e,
        Err(_) => return,
    };

    for entry in entries.flatten() {
        let path = entry.path();
        let name = entry.file_name();
        let name_str = name.to_string_lossy();

        if path.is_dir() {
            if matches!(
                name_str.as_ref(),
                "node_modules" | ".next" | ".git" | "target" | "dist" | "build" | "graphify-out"
            ) {
                continue;
            }
            collect_files(&path, extensions, out);
        } else if let Some(ext) = path.extension().and_then(|e| e.to_str()) {
            if extensions.is_empty() || extensions.contains(&ext) {
                out.push(path);
            }
        }
    }
}
