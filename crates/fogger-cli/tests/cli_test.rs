use fogger_protocol::{ExecutionPlan, PROTOCOL_VERSION, Tier};
use std::fs;
use std::process::Command;

#[test]
fn fogger_plan_outputs_valid_execution_plan_json() {
    let tmp = tempfile::tempdir().unwrap();
    let cfg = tmp.path().join("fogger.toml");
    fs::write(
        &cfg,
        r#"
language = "js"
default_tier = "standard"

[[tiers]]
pattern = "src/render/**"
tier = "hot"
"#,
    )
    .unwrap();

    let output = Command::new(env!("CARGO_BIN_EXE_fogger"))
        .args([
            "plan",
            "--config",
            cfg.to_str().unwrap(),
            "--seed",
            "abcdef0123456789abcdef0123456789",
        ])
        .output()
        .expect("run fogger plan");

    assert!(
        output.status.success(),
        "stderr: {}",
        String::from_utf8_lossy(&output.stderr)
    );

    let plan: ExecutionPlan =
        serde_json::from_slice(&output.stdout).expect("stdout must be valid ExecutionPlan JSON");
    assert_eq!(plan.version, PROTOCOL_VERSION);
    assert_eq!(plan.build_seed, "abcdef0123456789abcdef0123456789");
    assert_eq!(plan.default_tier, Tier::Standard);
    assert_eq!(plan.tier_rules.len(), 1);
    assert_eq!(plan.tier_rules[0].tier, Tier::Hot);
}

#[test]
fn fogger_build_runs_real_fogger_js_worker_end_to_end() {
    use fogger_protocol::BuildReport;
    use std::path::PathBuf;

    let repo_root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .unwrap()
        .parent()
        .unwrap()
        .to_path_buf();
    let worker_js = repo_root.join("plugins/fogger-js/dist/worker.js");
    assert!(
        worker_js.is_file(),
        "build plugins/fogger-js first so {} exists",
        worker_js.display()
    );

    let tmp = tempfile::tempdir().unwrap();
    let src = tmp.path().join("src");
    let out = tmp.path().join("dist");
    fs::create_dir_all(&src).unwrap();
    fs::write(
        src.join("secret.js"),
        r#"
/* @fogger:critical */
export function computeMagic(x) {
  return ((x * 13) ^ 4099) + "SECRET_TOKEN";
}
"#,
    )
    .unwrap();

    let cfg = tmp.path().join("fogger.toml");
    fs::write(
        &cfg,
        format!(
            r#"
language = "js"
default_tier = "standard"
seed = "00112233445566778899aabbccddeeff"

[plugins.js]
command = ["node", "{}"]
"#,
            worker_js.display()
        ),
    )
    .unwrap();

    let output = Command::new(env!("CARGO_BIN_EXE_fogger"))
        .args([
            "build",
            "--config",
            cfg.to_str().unwrap(),
            "--input",
            src.to_str().unwrap(),
            "--output",
            out.to_str().unwrap(),
            "--workspace",
            tmp.path().to_str().unwrap(),
        ])
        .output()
        .expect("run fogger build");

    assert!(
        output.status.success(),
        "stderr: {}",
        String::from_utf8_lossy(&output.stderr)
    );

    let report: BuildReport =
        serde_json::from_slice(&output.stdout).expect("stdout must be BuildReport JSON");
    assert_eq!(report.total_virtualized_functions, 1);

    let transformed = fs::read_to_string(out.join("secret.js")).unwrap();
    assert!(!transformed.contains("SECRET_TOKEN"));
    assert!(tmp.path().join(".fogger/symbol-map.json").is_file());
    assert!(tmp.path().join(".fogger/build-report.json").is_file());
}
