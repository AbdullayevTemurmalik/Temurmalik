use super::CheckReport;
use std::fs;
use std::path::Path;

fn extract_image_paths(content: &str) -> Vec<String> {
    let mut paths = Vec::new();
    for line in content.lines() {
        if let Some(pos) = line.find("imageSrc:") {
            let rest = &line[pos + "imageSrc:".len()..];
            if let Some(start) = rest.find('"') {
                let after = &rest[start + 1..];
                if let Some(end) = after.find('"') {
                    let candidate = &after[..end];
                    if candidate.starts_with("/images/") {
                        paths.push(candidate.to_string());
                    }
                }
            }
        }
    }
    paths
}

pub fn run(root: &Path) -> CheckReport {
    let mut report = CheckReport::default();
    let sources = [
        "src/data/localizedProjects.ts",
        "src/data/projects.ts",
        "src/data/certificates.ts",
    ];

    let mut total_bytes = 0u64;

    for rel in sources {
        let full = root.join(rel);
        let content = match fs::read_to_string(&full) {
            Ok(c) => c,
            Err(err) => {
                report.fail(format!("Cannot read {}: {}", rel, err));
                continue;
            }
        };

        let images = extract_image_paths(&content);
        if images.is_empty() {
            report.fail(format!("No imageSrc entries found in {}", rel));
            continue;
        }

        for img in images {
            let asset_path = root.join("public").join(img.trim_start_matches('/'));
            match fs::metadata(&asset_path) {
                Ok(meta) if meta.len() > 0 => {
                    total_bytes += meta.len();
                    report.ok();
                }
                Ok(_) => report.fail(format!("Empty image asset: public{}", img)),
                Err(_) => report.fail(format!("Missing image asset referenced by {}: public{}", rel, img)),
            }
        }
    }

    if total_bytes > 0 {
        println!(
            "  info: verified media assets ({:.2} MB total)",
            total_bytes as f64 / (1024.0 * 1024.0)
        );
    }

    report
}
