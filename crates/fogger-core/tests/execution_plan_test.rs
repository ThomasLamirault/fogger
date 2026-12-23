use fogger_core::{build_execution_plan, resolve_file_tier};
use fogger_protocol::{PROTOCOL_VERSION, Tier, VmFallback};

const SAMPLE_CONFIG: &str = r#"
language = "js"
default_tier = "standard"
seed = "deadbeefcafebabe0123456789abcdef"
exclude = ["node_modules/**", "dist/**"]

[js]
vm_fallback = "error"
mangle_properties = ["scoreSignature", "sessionToken"]

[[tiers]]
pattern = "src/render/**"
tier = "hot"

[[tiers]]
pattern = "src/anticheat/**"
tier = "critical"

[[tiers]]
pattern = "src/vendor/**"
tier = "skip"
"#;

#[test]
fn builds_canonical_execution_plan_from_toml_and_resolves_tiers() {
    let plan = build_execution_plan(SAMPLE_CONFIG, None).expect("valid config should parse");

    assert_eq!(plan.version, PROTOCOL_VERSION);
    assert_eq!(plan.language, "js");
    assert_eq!(plan.build_seed, "deadbeefcafebabe0123456789abcdef");
    assert_eq!(plan.default_tier, Tier::Standard);
    assert_eq!(plan.vm_fallback, VmFallback::Error);
    assert_eq!(
        plan.mangle_properties,
        vec!["scoreSignature".to_string(), "sessionToken".to_string()]
    );
    assert!(!plan.passes_by_tier[&Tier::Critical].contains(&"string-encrypt".to_string()));
    assert!(
        plan.mba_templates.len() >= 14,
        "expected egg-synthesized MBA templates in ExecutionPlan"
    );
    assert!(
        plan.mba_templates.iter().any(|t| t.nonlinear),
        "expected non-linear degree-2 MBA templates in ExecutionPlan"
    );
    assert_eq!(plan.tuning.mba_nonlinear_pct, 35);
    assert_eq!(plan.tuning.cff_decoy_states, 1);
    assert_eq!(plan.tuning.opaque_density_pct, 100);
    assert_eq!(plan.tuning.vm_padding_max, 16);

    // Custom [tuning] in fogger.toml is parsed and clamped cleanly
    let tuned_cfg = r#"
language = "js"
[tuning]
mba_nonlinear_pct = 250
cff_decoy_states = 12
opaque_density_pct = 60
vm_padding_max = 128
"#;
    let tuned_plan = build_execution_plan(tuned_cfg, Some("0123456789abcdef")).unwrap();
    assert_eq!(tuned_plan.tuning.mba_nonlinear_pct, 100);
    assert_eq!(tuned_plan.tuning.cff_decoy_states, 8);
    assert_eq!(tuned_plan.tuning.opaque_density_pct, 60);
    assert_eq!(tuned_plan.tuning.vm_padding_max, 64);

    assert_eq!(
        resolve_file_tier(&plan, "src/render/loop.ts").unwrap(),
        Tier::Hot
    );
    assert_eq!(
        resolve_file_tier(&plan, "src/anticheat/score.ts").unwrap(),
        Tier::Critical
    );
    assert_eq!(
        resolve_file_tier(&plan, "src/vendor/helper.js").unwrap(),
        Tier::Skip
    );
    assert_eq!(
        resolve_file_tier(&plan, "src/gameplay/wave.ts").unwrap(),
        Tier::Standard
    );
    assert_eq!(
        resolve_file_tier(&plan, "node_modules/three/build/three.module.js").unwrap(),
        Tier::Skip
    );
}

#[test]
fn seed_override_beats_config_and_missing_seed_generates_random_hex() {
    let plan_override =
        build_execution_plan(SAMPLE_CONFIG, Some("0011223344556677")).expect("override valid");
    assert_eq!(plan_override.build_seed, "0011223344556677");

    let cfg_no_seed = r#"language = "js""#;
    let p1 = build_execution_plan(cfg_no_seed, None).expect("random seed 1");
    let p2 = build_execution_plan(cfg_no_seed, None).expect("random seed 2");
    assert_eq!(p1.build_seed.len(), 32);
    assert!(p1.build_seed.chars().all(|c| c.is_ascii_hexdigit()));
    assert_ne!(p1.build_seed, p2.build_seed);

    let bad = build_execution_plan(cfg_no_seed, Some("not-hex!"));
    assert!(bad.is_err());
}

#[test]
fn resolves_plugin_command_in_cascade_order() {
    use fogger_core::{parse_config, resolve_plugin_command};
    use std::path::Path;

    // 1. Config override wins over env and workspace
    let cfg_override = parse_config(
        r#"
language = "js"
[plugins.js]
command = ["custom-node", "/opt/my-plugin.js"]
"#,
    )
    .unwrap();
    let cmd = resolve_plugin_command(
        &cfg_override,
        "js",
        Path::new("/nonexistent"),
        Some("env-plugin".to_string()),
    )
    .unwrap();
    assert_eq!(cmd, vec!["custom-node", "/opt/my-plugin.js"]);

    // 2. Env var wins over workspace
    let cfg_empty = parse_config(r#"language = "js""#).unwrap();
    let cmd_env = resolve_plugin_command(
        &cfg_empty,
        "js",
        Path::new("/nonexistent"),
        Some("node /tmp/env-worker.js".to_string()),
    )
    .unwrap();
    assert_eq!(cmd_env, vec!["node", "/tmp/env-worker.js"]);

    // 3. Workspace local path wins over PATH fallback
    let tmp = tempfile::tempdir().unwrap();
    let worker = tmp.path().join("plugins/fogger-js/dist/worker.js");
    std::fs::create_dir_all(worker.parent().unwrap()).unwrap();
    std::fs::write(&worker, "// worker").unwrap();
    let cmd_ws = resolve_plugin_command(&cfg_empty, "js", tmp.path(), None).unwrap();
    assert_eq!(
        cmd_ws,
        vec!["node".to_string(), worker.to_string_lossy().to_string()]
    );

    // 4. Fallback to PATH executable name
    let cmd_path =
        resolve_plugin_command(&cfg_empty, "js", Path::new("/nonexistent"), None).unwrap();
    assert_eq!(cmd_path, vec!["fogger-plugin-js"]);
}

#[test]
fn builds_cpp_execution_plan_with_llvm_passes_and_keep_exports() {
    let cpp_cfg = r#"
language = "cpp"
default_tier = "standard"
seed = "5661756c74427265616b657232303236"

[cpp]
keep_exports = ["vault_breaker_library_init", "vb_*"]
mangle_internal_names = true
strip_symbols = true

[[tiers]]
pattern = "src/simulation.cpp"
tier = "hot"

[[tiers]]
pattern = "src/vault_anticheat.cpp"
tier = "critical"
"#;

    let plan = build_execution_plan(cpp_cfg, None).expect("cpp config should parse");
    assert_eq!(plan.language, "cpp");
    assert_eq!(
        plan.cpp.keep_exports,
        vec![
            "vault_breaker_library_init".to_string(),
            "vb_*".to_string()
        ]
    );
    assert!(plan.cpp.mangle_internal_names);
    assert!(plan.cpp.strip_symbols);
    assert_eq!(plan.passes_by_tier[&Tier::Hot], vec!["mangle-symbols"]);
    assert!(plan.passes_by_tier[&Tier::Standard].contains(&"string-encrypt".to_string()));
    assert!(plan.passes_by_tier[&Tier::Standard].contains(&"float-mba".to_string()));
    assert!(plan.passes_by_tier[&Tier::Critical].contains(&"cff-switch".to_string()));
    assert!(plan.passes_by_tier[&Tier::Critical].contains(&"indirect-branch".to_string()));
    assert!(plan.mba_templates.len() >= 14);
}
