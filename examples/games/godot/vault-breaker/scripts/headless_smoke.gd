extends SceneTree

# Headless Godot 4.8 verification script: loads the obfuscated C++ GDExtension
# VaultBreakerCore and validates all hot/standard/critical methods end-to-end.
func _init() -> void:
	if not ClassDB.class_exists(&"VaultBreakerCore"):
		printerr("[vault-breaker-smoke] FAIL: VaultBreakerCore GDExtension class not registered")
		quit(1)
		return

	var core: Object = ClassDB.instantiate(&"VaultBreakerCore")
	if core == null:
		printerr("[vault-breaker-smoke] FAIL: Could not instantiate VaultBreakerCore")
		quit(1)
		return

	var swarm_val: float = float(core.call("step_swarm", 1.0 / 60.0, 10.0, -5.0))
	var dmg_val: float = float(core.call("compute_crit_damage", 42.0, 25.0, 7, 30.0))
	var drop_val: int = int(core.call("roll_module_drop", 6, 42, 0x9988776c))
	var seal_val: String = str(core.call("seal_leaderboard_entry", 4820, 6, 37))

	var ok := (not is_nan(swarm_val)) and dmg_val > 1.0 and drop_val >= 0 and drop_val <= 4 and seal_val.begins_with("VB_VAULT_SEAL_V1-")
	print("GODOT_SMOKE_JSON={\"ok\":%s,\"swarm\":%.4f,\"damage\":%.1f,\"drop\":%d,\"seal\":\"%s\"}" % [
		"true" if ok else "false", swarm_val, dmg_val, drop_val, seal_val
	])
	quit(0 if ok else 1)
