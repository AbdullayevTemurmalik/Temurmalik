mod checks;

use std::env;
use std::path::PathBuf;
use std::process::ExitCode;
use std::time::Instant;

fn resolve_repo_root() -> PathBuf {
    if let Some(arg) = env::args().nth(1) {
        return PathBuf::from(arg);
    }
    env::current_dir().unwrap_or_else(|_| PathBuf::from("."))
}

fn main() -> ExitCode {
    let start = Instant::now();
    let root = resolve_repo_root();

    println!("=== TEMURMALIK PORTFOLIO AUDITOR (Rust) ===");
    println!("Root: {}\n", root.display());

    let mut total_errors = 0usize;

    let suites: [(&str, fn(&std::path::Path) -> checks::CheckReport); 4] = [
        ("Assets", checks::assets::run),
        ("i18n", checks::i18n::run),
        ("Links", checks::links::run),
        ("Security", checks::security::run),
    ];

    for (name, runner) in suites {
        let report = runner(&root);
        println!("[{}] passed={} failed={}", name, report.passed, report.errors.len());
        for err in &report.errors {
            println!("  FAIL: {}", err);
        }
        total_errors += report.errors.len();
    }

    println!();
    checks::metrics::print_summary(&root);

    let elapsed_ms = start.elapsed().as_secs_f64() * 1000.0;
    println!("\nCompleted in {:.2}ms (errors: {})", elapsed_ms, total_errors);

    if total_errors > 0 {
        ExitCode::FAILURE
    } else {
        ExitCode::SUCCESS
    }
}
