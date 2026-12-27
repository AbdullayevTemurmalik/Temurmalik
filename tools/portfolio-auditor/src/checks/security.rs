use super::{collect_files, CheckReport};
use std::fs;
use std::path::Path;

const FORBIDDEN_PATTERNS: [(&str, &str); 4] = [
    ("AIzaSy", "Possible Google API key"),
    ("ghp_", "Possible GitHub personal token"),
    ("sk-proj-", "Possible OpenAI API key"),
    ("tmaq77@gmail.com", "Removed Gmail address"),
];

pub fn run(root: &Path) -> CheckReport {
    let mut report = CheckReport::default();

    let gitignore_path = root.join(".gitignore");
    match fs::read_to_string(&gitignore_path) {
        Ok(content) if content.contains(".env*") => report.ok(),
        Ok(_) => report.fail(".gitignore does not exclude .env* files"),
        Err(err) => report.fail(format!("Cannot read .gitignore: {}", err)),
    }

    let mut files = Vec::new();
    collect_files(&root.join("src"), &["ts", "tsx", "js", "mjs", "css"], &mut files);
    collect_files(&root.join("public"), &["svg", "txt"], &mut files);

    for file in &files {
        let content = match fs::read_to_string(file) {
            Ok(c) => c,
            Err(_) => continue,
        };
        let rel = file.strip_prefix(root).unwrap_or(file).display();

        for (needle, label) in FORBIDDEN_PATTERNS {
            if content.contains(needle) {
                report.fail(format!("{} found in {}", label, rel));
            }
        }

        // Catch Telegram bot token shape: digits + ':' + "AA"
        if content.contains(":AAG") || content.contains(":AAH") || content.contains(":AAE") {
            report.fail(format!("Possible Telegram bot token found in {}", rel));
        }
    }

    if report.errors.is_empty() {
        report.passed += files.len();
    }

    report
}
