use crate::FoggerError;
use crate::config::FoggerConfig;
use fogger_protocol::{ExecutionPlan, PROTOCOL_VERSION, PassTuning, Tier};
use globset::Glob;
use std::collections::BTreeMap;

pub fn default_passes_for_language(language: &str) -> BTreeMap<Tier, Vec<String>> {
    let mut map = BTreeMap::new();
    match language {
        "js" => {
            map.insert(Tier::Skip, vec![]);
            map.insert(
                Tier::Hot,
                vec!["mangle-properties".to_string(), "mangle".to_string()],
            );
            map.insert(
                Tier::Standard,
                vec![
                    "glsl-protect".to_string(),
                    "mangle-properties".to_string(),
                    "string-encrypt".to_string(),
                    "mba-constants".to_string(),
                    "opaque-predicates".to_string(),
                    "cff-light".to_string(),
                    "mangle".to_string(),
                ],
            );
            map.insert(
                Tier::Critical,
                vec![
                    "glsl-protect".to_string(),
                    "mangle-properties".to_string(),
                    "vm-bytecode".to_string(),
                    "mangle".to_string(),
                ],
            );
        }
        "cpp" => {
            map.insert(Tier::Skip, vec![]);
            map.insert(Tier::Hot, vec!["mangle-symbols".to_string()]);
            map.insert(
                Tier::Standard,
                vec![
                    "string-encrypt".to_string(),
                    "mba-constants".to_string(),
                    "float-mba".to_string(),
                    "opaque-predicates".to_string(),
                    "bogus-cf".to_string(),
                    "mangle-symbols".to_string(),
                ],
            );
            map.insert(
                Tier::Critical,
                vec![
                    "string-encrypt".to_string(),
                    "mba-constants".to_string(),
                    "float-mba".to_string(),
                    "opaque-predicates".to_string(),
                    "cff-switch".to_string(),
                    "indirect-branch".to_string(),
                    "mangle-symbols".to_string(),
                ],
            );
        }
        _ => {
            map.insert(Tier::Skip, vec![]);
            map.insert(Tier::Hot, vec![]);
            map.insert(Tier::Standard, vec![]);
            map.insert(Tier::Critical, vec![]);
        }
    }
    map
}

pub fn generate_random_seed() -> Result<String, FoggerError> {
    let mut bytes = [0u8; 16];
    getrandom::fill(&mut bytes).map_err(|e| FoggerError::Config(format!("rng failed: {e}")))?;
    Ok(bytes.iter().map(|b| format!("{b:02x}")).collect())
}

pub fn validate_seed(seed: &str) -> Result<String, FoggerError> {
    let trimmed = seed.trim().to_ascii_lowercase();
    if trimmed.is_empty() || !trimmed.chars().all(|c| c.is_ascii_hexdigit()) {
        return Err(FoggerError::Config(format!(
            "invalid Build Seed '{seed}': must be a non-empty hexadecimal string"
        )));
    }
    Ok(trimmed)
}

pub fn parse_config(toml_content: &str) -> Result<FoggerConfig, FoggerError> {
    toml::from_str::<FoggerConfig>(toml_content)
        .map_err(|e| FoggerError::Config(format!("failed to parse fogger.toml: {e}")))
}

pub fn build_execution_plan(
    toml_content: &str,
    seed_override: Option<&str>,
) -> Result<ExecutionPlan, FoggerError> {
    build_execution_plan_with_tuning(toml_content, seed_override, None)
}

pub fn build_execution_plan_with_tuning(
    toml_content: &str,
    seed_override: Option<&str>,
    tuning_override: Option<PassTuning>,
) -> Result<ExecutionPlan, FoggerError> {
    let cfg = parse_config(toml_content)?;
    let build_seed = match seed_override.or(cfg.seed.as_deref()) {
        Some(raw) => validate_seed(raw)?,
        None => generate_random_seed()?,
    };

    // Validate all glob patterns eagerly so invalid config fails fast.
    for pat in &cfg.exclude {
        Glob::new(pat)
            .map_err(|e| FoggerError::Config(format!("invalid exclude glob '{pat}': {e}")))?;
    }
    for rule in &cfg.tiers {
        Glob::new(&rule.pattern).map_err(|e| {
            FoggerError::Config(format!("invalid tier glob '{}': {e}", rule.pattern))
        })?;
    }

    let passes_by_tier = default_passes_for_language(&cfg.language);
    let mba_templates = fogger_mba::synthesize_mba_templates(&build_seed);
    let tuning = tuning_override.unwrap_or(cfg.tuning).clamped();

    Ok(ExecutionPlan {
        version: PROTOCOL_VERSION,
        language: cfg.language,
        build_seed,
        default_tier: cfg.default_tier,
        tier_rules: cfg.tiers,
        exclude: cfg.exclude,
        vm_fallback: cfg.js.vm_fallback,
        vm_backend: cfg.js.vm_backend,
        mangle_properties: cfg.js.mangle_properties,
        mba_templates,
        tuning,
        cpp: cfg.cpp,
        passes_by_tier,
        symbol_map_path: cfg.symbol_map_path,
    })
}

pub fn resolve_file_tier(plan: &ExecutionPlan, rel_path: &str) -> Result<Tier, FoggerError> {
    let normalized = rel_path.replace('\\', "/");
    let normalized = normalized.strip_prefix("./").unwrap_or(&normalized);

    for pat in &plan.exclude {
        let matcher = Glob::new(pat)
            .map_err(|e| FoggerError::Config(format!("invalid exclude glob '{pat}': {e}")))?
            .compile_matcher();
        if matcher.is_match(normalized) {
            return Ok(Tier::Skip);
        }
    }

    let mut matched_tier: Option<Tier> = None;
    for rule in &plan.tier_rules {
        let matcher = Glob::new(&rule.pattern)
            .map_err(|e| {
                FoggerError::Config(format!("invalid tier glob '{}': {e}", rule.pattern))
            })?
            .compile_matcher();
        if matcher.is_match(normalized) {
            matched_tier = Some(rule.tier);
        }
    }

    Ok(matched_tier.unwrap_or(plan.default_tier))
}
