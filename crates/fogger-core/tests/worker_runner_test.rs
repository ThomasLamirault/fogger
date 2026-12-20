use fogger_core::{BuildOptions, run_build};
use fogger_protocol::{BuildReport, SymbolEntry};
use std::fs;

#[test]
fn runs_ndjson_worker_and_writes_outputs_report_and_symbol_map() {
    let tmp = tempfile::tempdir().unwrap();
    let root = tmp.path();

    // Fake JS worker speaking fogger NDJSON protocol
    let worker_script = root.join("fake-worker.mjs");
    fs::write(
        &worker_script,
        r#"
import readline from 'node:readline';
const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => {
  const msg = JSON.parse(line);
  if (msg.type === 'init') {
    process.stdout.write(JSON.stringify({ type: 'ready' }) + '\n');
  } else if (msg.type === 'transform') {
    const out = `/* tier:${msg.tier} */\n` + msg.code.replace('secret', '_0x1');
    process.stdout.write(JSON.stringify({
      type: 'transformed',
      id: msg.id,
      code: out,
      symbol_map: [{
        original: 'secret',
        obfuscated: '_0x1',
        file: msg.filename,
        kind: 'identifier',
        tier: msg.tier
      }],
      metrics: {
        file: msg.filename,
        tier: msg.tier,
        original_bytes: Buffer.byteLength(msg.code),
        obfuscated_bytes: Buffer.byteLength(out),
        virtualized_functions: msg.tier === 'critical' ? 1 : 0,
        encrypted_strings: 1,
        encrypted_shaders: 0
      }
    }) + '\n');
  } else if (msg.type === 'shutdown') {
    process.exit(0);
  }
});
"#,
    )
    .unwrap();

    let src_dir = root.join("src");
    fs::create_dir_all(src_dir.join("anticheat")).unwrap();
    fs::create_dir_all(src_dir.join("render")).unwrap();
    fs::write(
        src_dir.join("anticheat/score.js"),
        "export const secret = 42;\n",
    )
    .unwrap();
    fs::write(
        src_dir.join("render/loop.js"),
        "export function tick() { return 1; }\n",
    )
    .unwrap();

    let config_path = root.join("fogger.toml");
    fs::write(
        &config_path,
        format!(
            r#"
language = "js"
default_tier = "standard"
seed = "0123456789abcdef0123456789abcdef"

[plugins.js]
command = ["node", "{}"]

[[tiers]]
pattern = "render/**"
tier = "hot"

[[tiers]]
pattern = "anticheat/**"
tier = "critical"
"#,
            worker_script.display()
        ),
    )
    .unwrap();

    let out_dir = root.join("dist");
    let report = run_build(&BuildOptions {
        config_path: config_path.clone(),
        input_dir: src_dir.clone(),
        output_dir: out_dir.clone(),
        workspace_root: root.to_path_buf(),
        seed_override: None,
    })
    .expect("build should succeed");

    assert_eq!(report.build_seed, "0123456789abcdef0123456789abcdef");
    assert_eq!(report.files.len(), 2);
    assert_eq!(report.total_virtualized_functions, 1);

    let out_score = fs::read_to_string(out_dir.join("anticheat/score.js")).unwrap();
    assert!(out_score.contains("/* tier:critical */"));
    assert!(out_score.contains("_0x1"));

    // Symbol Map and build report must be written in .fogger/, NEVER inside dist/
    assert!(!out_dir.join("symbol-map.json").exists());
    let report_json = fs::read_to_string(root.join(".fogger/build-report.json")).unwrap();
    let parsed_report: BuildReport = serde_json::from_str(&report_json).unwrap();
    assert_eq!(parsed_report.build_seed, report.build_seed);

    let sym_json = fs::read_to_string(root.join(".fogger/symbol-map.json")).unwrap();
    let symbols: Vec<SymbolEntry> = serde_json::from_str(&sym_json).unwrap();
    assert_eq!(symbols.len(), 2);
}
