use super::CheckReport;
use std::fs;
use std::path::Path;

const EXPECTED_LOCALES: [&str; 11] = [
    "uz", "en", "ru", "zh", "es", "fr", "ja", "de", "it", "tr", "ar",
];

pub fn run(root: &Path) -> CheckReport {
    let mut report = CheckReport::default();

    let config_path = root.join("src/i18n/config.ts");
    match fs::read_to_string(&config_path) {
        Ok(content) => {
            if content.contains("defaultLocale: Locale = \"uz\"") {
                report.ok();
            } else {
                report.fail("src/i18n/config.ts defaultLocale is not set to \"uz\"");
            }
            for locale in EXPECTED_LOCALES {
                if content.contains(&format!("\"{}\"", locale)) {
                    report.ok();
                } else {
                    report.fail(format!("Locale '{}' missing in src/i18n/config.ts", locale));
                }
            }
        }
        Err(err) => report.fail(format!("Cannot read src/i18n/config.ts: {}", err)),
    }

    for locale in EXPECTED_LOCALES {
        let ts_path = root.join(format!("src/i18n/locales/{}.ts", locale));
        let json_path = root.join(format!("messages/{}.json", locale));

        if ts_path.is_file() {
            report.ok();
        } else {
            report.fail(format!("Missing locale TS dictionary: {}", ts_path.display()));
        }

        match fs::read_to_string(&json_path) {
            Ok(raw) if raw.trim().starts_with('{') && raw.trim().ends_with('}') => report.ok(),
            Ok(_) => report.fail(format!("Malformed JSON wrapper: {}", json_path.display())),
            Err(_) => report.fail(format!("Missing locale JSON file: {}", json_path.display())),
        }
    }

    report
}
