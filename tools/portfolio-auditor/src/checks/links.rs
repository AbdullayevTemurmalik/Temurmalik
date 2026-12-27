use super::{collect_files, CheckReport};
use std::fs;
use std::path::Path;

const DEAD_ANCHORS: [&str; 2] = ["#expertise", "#tech-stack"];

pub fn run(root: &Path) -> CheckReport {
    let mut report = CheckReport::default();
    let mut files = Vec::new();
    collect_files(&root.join("src"), &["ts", "tsx"], &mut files);

    for file in files {
        let content = match fs::read_to_string(&file) {
            Ok(c) => c,
            Err(_) => continue,
        };
        let rel = file.strip_prefix(root).unwrap_or(&file).display();

        for anchor in DEAD_ANCHORS {
            if content.contains(anchor) {
                report.fail(format!("Dead anchor '{}' found in {}", anchor, rel));
            }
        }

        if content.contains("http://localhost") && !rel.to_string().contains("README") {
            report.fail(format!("Hardcoded localhost URL found in {}", rel));
        }
    }

    let site_path = root.join("src/config/site.ts");
    match fs::read_to_string(&site_path) {
        Ok(content) => {
            if content.contains("https://github.com/AbdullayevTemurmalik") {
                report.ok();
            } else {
                report.fail("Missing verified GitHub URL in src/config/site.ts");
            }
            if content.contains("https://t.me/TM_Backdev") {
                report.ok();
            } else {
                report.fail("Missing verified Telegram URL in src/config/site.ts");
            }
            if content.contains("https://instagram.com/temurmalik.ai") {
                report.ok();
            } else {
                report.fail("Missing verified Instagram URL in src/config/site.ts");
            }
        }
        Err(err) => report.fail(format!("Cannot read src/config/site.ts: {}", err)),
    }

    report
}
