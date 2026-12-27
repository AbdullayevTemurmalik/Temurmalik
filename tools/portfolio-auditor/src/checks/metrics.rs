use super::collect_files;
use std::collections::BTreeMap;
use std::fs;
use std::path::Path;

pub fn print_summary(root: &Path) {
    let mut files = Vec::new();
    collect_files(
        &root.join("src"),
        &["ts", "tsx", "css"],
        &mut files,
    );
    collect_files(
        &root.join("tools"),
        &["rs", "toml"],
        &mut files,
    );

    let mut stats: BTreeMap<String, (usize, usize)> = BTreeMap::new();
    let mut total_lines = 0usize;

    for file in files {
        let ext = match file.extension().and_then(|e| e.to_str()) {
            Some(e) => e.to_string(),
            None => continue,
        };
        let lines = fs::read_to_string(&file)
            .map(|c| c.lines().count())
            .unwrap_or(0);
        let entry = stats.entry(ext).or_insert((0, 0));
        entry.0 += 1;
        entry.1 += lines;
        total_lines += lines;
    }

    println!("[Metrics] source breakdown:");
    for (ext, (count, lines)) in stats {
        let pct = if total_lines > 0 {
            (lines as f64 / total_lines as f64) * 100.0
        } else {
            0.0
        };
        println!("  .{:<4} {:>3} files  {:>6} lines ({:>5.1}%)", ext, count, lines, pct);
    }
}
