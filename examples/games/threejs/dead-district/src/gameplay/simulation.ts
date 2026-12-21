import {
  calculateBulletDamage,
  computeKillPoints,
  computeLeaderboardSeal,
  rollWeaponDrop,
} from "../anticheat/scoring";
import { WEAPONS } from "./weapons";

export const WAVE_INTERVAL_SEC = 15.0;
export const CITY_HALF_SIZE = 54.0;
export const PLAYER_EYE_HEIGHT = 1.68;
export const PLAYER_RADIUS = 0.55;

export interface BuildingBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  color: number;
}

export type ZombieKind = 0 | 1 | 2; // 0 = Walker, 1 = Runner, 2 = Brute

export interface ZombieEntity {
  id: number;
  kind: ZombieKind;
  x: number;
  z: number;
  yaw: number;
  hp: number;
  maxHp: number;
  speed: number;
  radius: number;
  height: number;
  attackCooldown: number;
  hitFlash: number;
  stridePhase: number;
}

export interface WeaponDropEntity {
  id: number;
  weaponIndex: number;
  x: number;
  z: number;
  ttl: number;
}

export interface TracerEvent {
  x0: number;
  y0: number;
  z0: number;
  x1: number;
  y1: number;
  z1: number;
  color: number;
  hit: boolean;
}

export interface PlayerInput {
  forward: number; // -1..1
  strafe: number; // -1..1
  jump: boolean;
  fire: boolean;
  reload: boolean;
  selectWeapon: number; // -1 for none, 0..4 to switch
}

export interface StepEvents {
  tracers: TracerEvent[];
  hitMarker: boolean;
  killedThisTick: number;
  pickedWeapon: number; // -1 if none
  waveAdvanced: boolean;
  playerDamaged: boolean;
  shotFired: boolean;
}

export interface DeadDistrictState {
  // Player transform & status
  playerX: number;
  playerY: number;
  playerZ: number;
  playerVy: number;
  yaw: number;
  pitch: number;
  hp: number;
  alive: boolean;

  // Weapons (unlimited reserve; magazine-only reload)
  weaponIndex: number;
  unlockedWeapons: boolean[];
  magAmmo: number;
  reloadTimer: number;
  fireCooldown: number;
  recoil: number;

  // Waves & score
  elapsed: number;
  wave: number;
  waveTimer: number;
  spawnTimer: number;
  score: number;
  kills: number;
  headshots: number;
  combo: number;
  comboTimer: number;
  leaderboardSeal: string;

  // World entities
  buildings: BuildingBox[];
  zombies: ZombieEntity[];
  drops: WeaponDropEntity[];
  nextEntityId: number;
  rngState: number;
}

function nextRand(state: DeadDistrictState): number {
  state.rngState = (Math.imul(state.rngState, 1664525) + 1013904223) >>> 0;
  return state.rngState / 0x100000000;
}

/**
 * Generates a deterministic grid of urban city blocks with wide avenues & central plaza
 * so the player always spawns safely in the open square with clear sightlines.
 */
export function buildCityLayout(): BuildingBox[] {
  const buildings: BuildingBox[] = [];
  const palette = [0x1e293b, 0x263147, 0x1c2536, 0x2a2f42, 0x172030];
  const blockSize = 10.5;
  const stride = 20.0;

  let idx = 0;
  for (let gx = -2; gx <= 2; gx++) {
    for (let gz = -2; gz <= 2; gz++) {
      // Leave the central plaza open for spawn & maneuvering
      if (gx === 0 && gz === 0) continue;
      const cx = gx * stride;
      const cz = gz * stride;
      const halfW = blockSize * 0.5;
      const height = 9 + ((idx * 7 + 5) % 18);
      buildings.push({
        minX: cx - halfW,
        maxX: cx + halfW,
        minZ: cz - halfW,
        maxZ: cz + halfW,
        height,
        color: palette[idx % palette.length],
      });
      idx++;
    }
  }
  return buildings;
}

export function createInitialGameState(): DeadDistrictState {
  const buildings = buildCityLayout();
  const unlocked = WEAPONS.map((_, i) => i === 0);
  const state: DeadDistrictState = {
    playerX: 0,
    playerY: 0,
    playerZ: 0,
    playerVy: 0,
    yaw: 0,
    pitch: 0,
    hp: 100,
    alive: true,

    weaponIndex: 0,
    unlockedWeapons: unlocked,
    magAmmo: WEAPONS[0].magSize,
    reloadTimer: 0,
    fireCooldown: 0,
    recoil: 0,

    elapsed: 0,
    wave: 1,
    waveTimer: 0,
    spawnTimer: 0.4,
    score: 0,
    kills: 0,
    headshots: 0,
    combo: 0,
    comboTimer: 0,
    leaderboardSeal: computeLeaderboardSeal(0, 0, 1, 0),

    buildings,
    zombies: [],
    drops: [],
    nextEntityId: 1,
    rngState: 0x51a7c0de,
  };

  // Spawn an initial small squad down the avenues so action starts immediately
  for (let i = 0; i < 4; i++) {
    spawnZombie(state);
  }
  return state;
}

export function resolveCircleBuildings(
  x: number,
  z: number,
  radius: number,
  buildings: readonly BuildingBox[]
): { x: number; z: number } {
  let rx = Math.max(-CITY_HALF_SIZE + radius, Math.min(CITY_HALF_SIZE - radius, x));
  let rz = Math.max(-CITY_HALF_SIZE + radius, Math.min(CITY_HALF_SIZE - radius, z));

  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    const closestX = Math.max(b.minX, Math.min(rx, b.maxX));
    const closestZ = Math.max(b.minZ, Math.min(rz, b.maxZ));
    const dx = rx - closestX;
    const dz = rz - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      if (distSq > 0.00001) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        rx += (dx / dist) * push;
        rz += (dz / dist) * push;
      } else {
        // Inside AABB: push out along shortest axis
        const dLeft = Math.abs(rx - b.minX);
        const dRight = Math.abs(b.maxX - rx);
        const dTop = Math.abs(rz - b.minZ);
        const dBot = Math.abs(b.maxZ - rz);
        const m = Math.min(dLeft, dRight, dTop, dBot);
        if (m === dLeft) rx = b.minX - radius;
        else if (m === dRight) rx = b.maxX + radius;
        else if (m === dTop) rz = b.minZ - radius;
        else rz = b.maxZ + radius;
      }
    }
  }
  return { x: rx, z: rz };
}

function rayIntersectsBox(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  b: BuildingBox,
  maxDist: number
): number {
  let tmin = 0;
  let tmax = maxDist;

  const axes: Array<[number, number, number, number]> = [
    [ox, dx, b.minX, b.maxX],
    [oy, dy, 0, b.height],
    [oz, dz, b.minZ, b.maxZ],
  ];

  for (let i = 0; i < 3; i++) {
    const [o, d, minV, maxV] = axes[i];
    if (Math.abs(d) < 1e-6) {
      if (o < minV || o > maxV) return -1;
    } else {
      let t1 = (minV - o) / d;
      let t2 = (maxV - o) / d;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return -1;
    }
  }
  return tmin >= 0 && tmin <= maxDist ? tmin : -1;
}

export function getTargetZombieCap(wave: number): number {
  // Grows steadily every 15-second wave: 6, 10, 14, 18, ... up to 56 active zombies
  return Math.min(56, 6 + (wave - 1) * 4);
}

export function getSpawnInterval(wave: number): number {
  return Math.max(0.28, 1.85 - (wave - 1) * 0.22);
}

export function spawnZombie(state: DeadDistrictState): void {
  // Pick a street avenue spawn ring 18..42m from player, outside buildings
  let sx = 0;
  let sz = -24;
  for (let attempt = 0; attempt < 16; attempt++) {
    const angle = nextRand(state) * Math.PI * 2;
    const dist = 18 + nextRand(state) * 24;
    const cx = state.playerX + Math.cos(angle) * dist;
    const cz = state.playerZ + Math.sin(angle) * dist;
    if (Math.abs(cx) > CITY_HALF_SIZE - 2 || Math.abs(cz) > CITY_HALF_SIZE - 2) continue;

    let blocked = false;
    for (let i = 0; i < state.buildings.length; i++) {
      const b = state.buildings[i];
      if (cx > b.minX - 1 && cx < b.maxX + 1 && cz > b.minZ - 1 && cz < b.maxZ + 1) {
        blocked = true;
        break;
      }
    }
    if (!blocked) {
      sx = cx;
      sz = cz;
      break;
    }
  }

  const r = nextRand(state);
  let kind: ZombieKind = 0;
  if (state.wave >= 3 && r > 0.8) {
    kind = 2; // Brute
  } else if (state.wave >= 2 && r > 0.48) {
    kind = 1; // Runner
  }

  const hpScale = 1 + (state.wave - 1) * 0.14;
  const baseHp = kind === 2 ? 190 : kind === 1 ? 65 : 95;
  const maxHp = Math.round(baseHp * hpScale);
  const speed =
    (kind === 1 ? 5.1 : kind === 2 ? 2.4 : 3.2) + Math.min(1.8, (state.wave - 1) * 0.18);

  state.zombies.push({
    id: state.nextEntityId++,
    kind,
    x: sx,
    z: sz,
    yaw: Math.atan2(state.playerX - sx, state.playerZ - sz),
    hp: maxHp,
    maxHp,
    speed,
    radius: kind === 2 ? 0.68 : 0.48,
    height: kind === 2 ? 2.25 : 1.85,
    attackCooldown: 0,
    hitFlash: 0,
    stridePhase: nextRand(state) * Math.PI * 2,
  });
}

export function startReload(state: DeadDistrictState): void {
  const weapon = WEAPONS[state.weaponIndex];
  if (state.reloadTimer > 0) return;
  if (state.magAmmo >= weapon.magSize) return;
  state.reloadTimer = weapon.reloadSec;
}

export function switchWeapon(state: DeadDistrictState, index: number): void {
  if (index < 0 || index >= WEAPONS.length) return;
  if (!state.unlockedWeapons[index]) return;
  if (index === state.weaponIndex) return;
  state.weaponIndex = index;
  state.reloadTimer = 0;
  state.fireCooldown = 0.15;
  // Unlimited reserve: newly switched weapon starts with a full magazine ready
  state.magAmmo = WEAPONS[index].magSize;
}

function fireCurrentWeapon(state: DeadDistrictState, events: StepEvents): void {
  const weapon = WEAPONS[state.weaponIndex];
  if (state.reloadTimer > 0 || state.fireCooldown > 0) return;
  if (state.magAmmo <= 0) {
    startReload(state);
    return;
  }

  state.magAmmo -= 1;
  state.fireCooldown = weapon.fireInterval;
  state.recoil = Math.min(1, state.recoil + (weapon.pellets > 1 ? 0.85 : 0.35));
  events.shotFired = true;

  const ox = state.playerX;
  const oy = state.playerY + PLAYER_EYE_HEIGHT;
  const oz = state.playerZ;

  const cosPitch = Math.cos(state.pitch);
  const baseDx = -Math.sin(state.yaw) * cosPitch;
  const baseDy = Math.sin(state.pitch);
  const baseDz = -Math.cos(state.yaw) * cosPitch;

  for (let p = 0; p < weapon.pellets; p++) {
    const spreadX = (nextRand(state) - 0.5) * 2 * weapon.spread;
    const spreadY = (nextRand(state) - 0.5) * 2 * weapon.spread;
    const spreadZ = (nextRand(state) - 0.5) * 2 * weapon.spread;
    let dx = baseDx + spreadX;
    let dy = baseDy + spreadY;
    let dz = baseDz + spreadZ;
    const invLen = 1 / Math.max(1e-6, Math.sqrt(dx * dx + dy * dy + dz * dz));
    dx *= invLen;
    dy *= invLen;
    dz *= invLen;

    // 1. Find closest building occlusion along ray
    let maxDist = weapon.range;
    for (let b = 0; b < state.buildings.length; b++) {
      const hitT = rayIntersectsBox(ox, oy, oz, dx, dy, dz, state.buildings[b], maxDist);
      if (hitT >= 0 && hitT < maxDist) {
        maxDist = hitT;
      }
    }

    // 2. Find closest zombie cylinder intersected before maxDist
    let hitZombieIdx = -1;
    let bestT = maxDist;
    let hitHead = false;

    for (let zi = 0; zi < state.zombies.length; zi++) {
      const z = state.zombies[zi];
      if (z.hp <= 0) continue;
      // Closest point on ray to zombie vertical axis (x, z)
      const toX = z.x - ox;
      const toZ = z.z - oz;
      const horizLenSq = dx * dx + dz * dz;
      const t = horizLenSq > 1e-6 ? (toX * dx + toZ * dz) / horizLenSq : 0;
      if (t <= 0.2 || t >= bestT) continue;

      const px = ox + dx * t;
      const py = oy + dy * t;
      const pz = oz + dz * t;
      const distXZSq = (px - z.x) * (px - z.x) + (pz - z.z) * (pz - z.z);
      const hitRadius = z.radius * 1.18;
      if (distXZSq <= hitRadius * hitRadius && py >= 0 && py <= z.height) {
        bestT = t;
        hitZombieIdx = zi;
        hitHead = py >= z.height * 0.74;
      }
    }

    const endX = ox + dx * bestT;
    const endY = oy + dy * bestT;
    const endZ = oz + dz * bestT;

    events.tracers.push({
      x0: ox + baseDx * 0.55,
      y0: oy - 0.14,
      z0: oz + baseDz * 0.55,
      x1: endX,
      y1: endY,
      z1: endZ,
      color: weapon.color,
      hit: hitZombieIdx !== -1,
    });

    if (hitZombieIdx !== -1) {
      const target = state.zombies[hitZombieIdx];
      const dmg = calculateBulletDamage(
        weapon.damage,
        bestT,
        hitHead ? 1 : 0,
        state.wave
      );
      target.hp -= dmg;
      target.hitFlash = 0.14;
      events.hitMarker = true;

      if (target.hp <= 0) {
        state.kills += 1;
        if (hitHead) state.headshots += 1;
        state.combo = state.comboTimer > 0 ? state.combo + 1 : 1;
        state.comboTimer = 4.0;
        const pts = computeKillPoints(
          target.kind,
          state.combo,
          hitHead ? 1 : 0,
          state.wave
        );
        state.score += pts;
        state.leaderboardSeal = computeLeaderboardSeal(
          state.score,
          state.kills,
          state.wave,
          state.headshots
        );
        events.killedThisTick += 1;

        // Deterministic weapon drop roll (WASM critical target)
        const droppedWeapon = rollWeaponDrop(state.kills, state.wave, state.weaponIndex);
        if (droppedWeapon >= 0 && droppedWeapon < WEAPONS.length) {
          state.drops.push({
            id: state.nextEntityId++,
            weaponIndex: droppedWeapon,
            x: target.x,
            z: target.z,
            ttl: 20.0,
          });
        }
      }
    }
  }

  // Remove killed zombies after all pellets resolve
  if (events.killedThisTick > 0) {
    state.zombies = state.zombies.filter((z) => z.hp > 0);
  }

  // Auto-reload immediately when magazine hits 0 (infinite reserve)
  if (state.magAmmo === 0) {
    startReload(state);
  }
}

export function stepGameSimulation(
  state: DeadDistrictState,
  dt: number,
  input: PlayerInput
): StepEvents {
  const events: StepEvents = {
    tracers: [],
    hitMarker: false,
    killedThisTick: 0,
    pickedWeapon: -1,
    waveAdvanced: false,
    playerDamaged: false,
    shotFired: false,
  };

  if (!state.alive) return events;

  state.elapsed += dt;
  state.waveTimer += dt;
  state.recoil = Math.max(0, state.recoil - dt * 5.2);
  if (state.fireCooldown > 0) state.fireCooldown = Math.max(0, state.fireCooldown - dt);
  if (state.comboTimer > 0) {
    state.comboTimer = Math.max(0, state.comboTimer - dt);
    if (state.comboTimer === 0) state.combo = 0;
  }

  // Every 15 seconds, escalate wave (more zombies, faster spawn)
  if (state.waveTimer >= WAVE_INTERVAL_SEC) {
    state.waveTimer -= WAVE_INTERVAL_SEC;
    state.wave += 1;
    events.waveAdvanced = true;
    state.leaderboardSeal = computeLeaderboardSeal(
      state.score,
      state.kills,
      state.wave,
      state.headshots
    );
  }

  // Weapon switching & reload completion (unlimited reserve)
  if (input.selectWeapon >= 0) {
    switchWeapon(state, input.selectWeapon);
  }
  if (input.reload) {
    startReload(state);
  }
  if (state.reloadTimer > 0) {
    state.reloadTimer -= dt;
    if (state.reloadTimer <= 0) {
      state.reloadTimer = 0;
      state.magAmmo = WEAPONS[state.weaponIndex].magSize;
    }
  }

  // Player movement relative to yaw
  const moveSpeed = 7.4;
  const fwdX = -Math.sin(state.yaw);
  const fwdZ = -Math.cos(state.yaw);
  const rightX = Math.cos(state.yaw);
  const rightZ = -Math.sin(state.yaw);

  let vx = fwdX * input.forward + rightX * input.strafe;
  let vz = fwdZ * input.forward + rightZ * input.strafe;
  const vLen = Math.sqrt(vx * vx + vz * vz);
  if (vLen > 1) {
    vx /= vLen;
    vz /= vLen;
  }

  const nextPos = resolveCircleBuildings(
    state.playerX + vx * moveSpeed * dt,
    state.playerZ + vz * moveSpeed * dt,
    PLAYER_RADIUS,
    state.buildings
  );
  state.playerX = nextPos.x;
  state.playerZ = nextPos.z;

  // Jump & gravity
  if (input.jump && state.playerY <= 0.001) {
    state.playerVy = 6.2;
  }
  state.playerVy -= 18.0 * dt;
  state.playerY += state.playerVy * dt;
  if (state.playerY < 0) {
    state.playerY = 0;
    state.playerVy = 0;
  }

  // Shooting
  if (input.fire) {
    fireCurrentWeapon(state, events);
  }

  // Zombie spawning scaled by wave
  state.spawnTimer -= dt;
  const cap = getTargetZombieCap(state.wave);
  if (state.spawnTimer <= 0 && state.zombies.length < cap) {
    spawnZombie(state);
    state.spawnTimer = getSpawnInterval(state.wave);
  }

  // Update zombies (chase player, avoid buildings, separate from each other, melee attack)
  for (let i = 0; i < state.zombies.length; i++) {
    const z = state.zombies[i];
    if (z.hitFlash > 0) z.hitFlash = Math.max(0, z.hitFlash - dt);
    if (z.attackCooldown > 0) z.attackCooldown = Math.max(0, z.attackCooldown - dt);

    const dx = state.playerX - z.x;
    const dz = state.playerZ - z.z;
    const dist = Math.max(0.001, Math.sqrt(dx * dx + dz * dz));
    z.yaw = Math.atan2(dx, dz);

    let stepX = (dx / dist) * z.speed * dt;
    let stepZ = (dz / dist) * z.speed * dt;

    // Soft separation from nearby zombies
    for (let j = 0; j < state.zombies.length; j++) {
      if (i === j) continue;
      const other = state.zombies[j];
      const sx = z.x - other.x;
      const sz = z.z - other.z;
      const minSep = z.radius + other.radius + 0.15;
      const dSq = sx * sx + sz * sz;
      if (dSq > 0.0001 && dSq < minSep * minSep) {
        const d = Math.sqrt(dSq);
        const push = (minSep - d) * 2.5 * dt;
        stepX += (sx / d) * push;
        stepZ += (sz / d) * push;
      }
    }

    if (dist > z.radius + PLAYER_RADIUS + 0.35) {
      const resolved = resolveCircleBuildings(
        z.x + stepX,
        z.z + stepZ,
        z.radius,
        state.buildings
      );
      z.x = resolved.x;
      z.z = resolved.z;
      z.stridePhase += dt * z.speed * 2.4;
    } else if (z.attackCooldown <= 0) {
      const meleeDmg = z.kind === 2 ? 18 : z.kind === 1 ? 10 : 12;
      state.hp = Math.max(0, state.hp - meleeDmg);
      z.attackCooldown = 0.85;
      events.playerDamaged = true;
      if (state.hp <= 0) {
        state.alive = false;
      }
    }
  }

  // Update & collect weapon drops
  for (let i = state.drops.length - 1; i >= 0; i--) {
    const drop = state.drops[i];
    drop.ttl -= dt;
    const dx = state.playerX - drop.x;
    const dz = state.playerZ - drop.z;
    if (dx * dx + dz * dz <= 1.85 * 1.85) {
      state.unlockedWeapons[drop.weaponIndex] = true;
      state.weaponIndex = drop.weaponIndex;
      state.magAmmo = WEAPONS[drop.weaponIndex].magSize;
      state.reloadTimer = 0;
      state.fireCooldown = 0.1;
      events.pickedWeapon = drop.weaponIndex;
      state.drops.splice(i, 1);
      continue;
    }
    if (drop.ttl <= 0) {
      state.drops.splice(i, 1);
    }
  }

  return events;
}
