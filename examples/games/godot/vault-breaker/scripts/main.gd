extends Node2D

var core: Object = null
var player_pos := Vector2(512.0, 320.0)
var drones: Array[Dictionary] = []
var bolts: Array[Dictionary] = []
var drops: Array[Dictionary] = []

var score: int = 0
var wave: int = 1
var kills: int = 0
var combo: int = 0
var shield: float = 100.0
var wave_timer: float = 0.0
var fire_cd: float = 0.0
var active_module: String = "Pulse Rifle"
var last_seal: String = ""
var swarm_checksum: float = 0.0

const MODULE_NAMES := ["None", "Overclock Shield", "Scatter Pulse", "Plasma Burst", "Railgun Core"]

func _ready() -> void:
	if ClassDB.class_exists(&"VaultBreakerCore"):
		core = ClassDB.instantiate(&"VaultBreakerCore")
	_spawn_wave(6)
	_refresh_seal()

func _spawn_wave(count: int) -> void:
	for i in range(count):
		var angle := (TAU / float(count)) * float(i) + float(wave) * 0.4
		var pos := player_pos + Vector2(cos(angle), sin(angle)) * 340.0
		drones.append({
			"pos": pos.clamp(Vector2(24, 24), Vector2(1000, 616)),
			"hp": 45.0 + float(wave) * 14.0,
			"speed": 65.0 + float(wave) * 10.0,
		})

func _refresh_seal() -> void:
	if core != null:
		last_seal = str(core.call("seal_leaderboard_entry", score, wave, kills))

func _process(delta: float) -> void:
	var move := Vector2.ZERO
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		move.y -= 1.0
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		move.y += 1.0
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		move.x -= 1.0
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		move.x += 1.0
	if move.length() > 0.0:
		player_pos = (player_pos + move.normalized() * 260.0 * delta).clamp(Vector2(24, 24), Vector2(1000, 616))

	if core != null:
		swarm_checksum = float(core.call("step_swarm", delta, player_pos.x - 512.0, player_pos.y - 320.0))

	fire_cd = maxf(0.0, fire_cd - delta)
	if (Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) or Input.is_key_pressed(KEY_SPACE)) and fire_cd <= 0.0:
		var dir := (get_viewport().get_mouse_position() - player_pos).normalized()
		if dir.length() < 0.01:
			dir = Vector2.RIGHT
		bolts.append({"pos": player_pos, "vel": dir * 560.0, "ttl": 1.6})
		fire_cd = 0.16

	for i in range(bolts.size() - 1, -1, -1):
		var b: Dictionary = bolts[i]
		b["pos"] = b["pos"] + b["vel"] * delta
		b["ttl"] = float(b["ttl"]) - delta
		if float(b["ttl"]) <= 0.0:
			bolts.remove_at(i)

	for di in range(drones.size() - 1, -1, -1):
		var d: Dictionary = drones[di]
		var to_p: Vector2 = player_pos - d["pos"]
		if to_p.length() > 1.0:
			d["pos"] = d["pos"] + to_p.normalized() * float(d["speed"]) * delta
		for bi in range(bolts.size() - 1, -1, -1):
			if (bolts[bi]["pos"] as Vector2).distance_to(d["pos"] as Vector2) < 22.0:
				var dist := (d["pos"] as Vector2).distance_to(player_pos) * 0.1
				var dmg := 35.0
				if core != null:
					dmg = float(core.call("compute_crit_damage", 42.0, dist, combo, 10.0))
				d["hp"] = float(d["hp"]) - dmg
				bolts.remove_at(bi)
				if float(d["hp"]) <= 0.0:
					kills += 1
					combo += 1
					score += 100 + wave * 25 + combo * 10
					if core != null:
						var drop_id := int(core.call("roll_module_drop", wave, kills, score ^ 0x55aa))
						if drop_id > 0:
							drops.append({"pos": d["pos"], "id": drop_id})
					drones.remove_at(di)
					_refresh_seal()
					break

	for i in range(drops.size() - 1, -1, -1):
		if (drops[i]["pos"] as Vector2).distance_to(player_pos) < 28.0:
			var id := clampi(int(drops[i]["id"]), 0, MODULE_NAMES.size() - 1)
			active_module = MODULE_NAMES[id]
			shield = minf(100.0, shield + 15.0)
			drops.remove_at(i)

	wave_timer += delta
	if wave_timer >= 15.0 or drones.is_empty():
		wave_timer = 0.0
		wave += 1
		_spawn_wave(5 + wave * 2)

	queue_redraw()

func _draw() -> void:
	draw_rect(Rect2(0, 0, 1024, 640), Color(0.06, 0.07, 0.11))
	for d in drones:
		draw_circle(d["pos"], 14.0, Color(0.95, 0.28, 0.32))
	for b in bolts:
		draw_circle(b["pos"], 5.0, Color(0.35, 0.92, 1.0))
	for dr in drops:
		draw_circle(dr["pos"], 9.0, Color(0.98, 0.82, 0.22))
	draw_circle(player_pos, 16.0, Color(0.24, 0.86, 0.56))
	draw_string(ThemeDB.fallback_font, Vector2(18, 28),
		"VAULT BREAKER | Wave %d | Score %d | Kills %d | Module: %s | Seal: %s" % [wave, score, kills, active_module, last_seal],
		HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color(0.92, 0.96, 1.0))
