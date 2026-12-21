/**
 * Critical anti-cheat & proprietary FPS gameplay formulas for Dead District.
 * Pure-numeric targets compile directly to obfuscated WebAssembly (vm_backend = "wasm"),
 * while string/table sealing runs inside the WASM-hosted encrypted VM Data Section.
 */

const SEAL_ROUNDS = [23, 47, 83, 131];
const SEAL_PREFIX = "DD_CITY_SEAL";

/* @fogger:critical */
export function calculateBulletDamage(
  baseDamage: number,
  distance: number,
  isHeadshot: number,
  wave: number
): number {
  const dropStart = 14.5;
  const maxDrop = 0.58;
  let falloff = 1.0;
  if (distance > dropStart) {
    const excess = (distance - dropStart) * 0.018;
    falloff = excess > maxDrop ? 1.0 - maxDrop : 1.0 - excess;
  }
  const hsMult = isHeadshot > 0 ? 1.65 : 1.0;
  const waveScale = 1.0 + Math.min(wave - 1, 10) * 0.03;
  const dmg = Math.floor(baseDamage * falloff * hsMult * waveScale);
  return dmg > 1 ? dmg : 1;
}

/* @fogger:critical */
export function computeKillPoints(
  zombieKind: number,
  combo: number,
  isHeadshot: number,
  wave: number
): number {
  let base = 100;
  if (zombieKind === 1) {
    base = 160;
  } else if (zombieKind === 2) {
    base = 320;
  }
  const cappedCombo = combo > 12 ? 12 : combo;
  const comboBonus = 1.0 + cappedCombo * 0.15;
  const hsBonus = isHeadshot > 0 ? 1.5 : 1.0;
  const waveBonus = 1.0 + (wave - 1) * 0.1;
  return Math.floor(base * comboBonus * hsBonus * waveBonus);
}

/* @fogger:critical */
export function rollWeaponDrop(
  killIndex: number,
  wave: number,
  currentWeaponIdx: number
): number {
  const mix = ((Math.imul(killIndex + 7, 1664525) + Math.imul(wave + 3, 1013904223)) >>> 0) % 100;
  // ~34% drop chance on zombie kills (higher early so players quickly sample weapons)
  const threshold = wave === 1 ? 38 : 34;
  if (mix >= threshold) {
    return -1;
  }
  // Pick one of weapons 1..4 (SMG, Shotgun, Rifle, Plasma), preferring a different weapon
  const pick = 1 + (((killIndex * 3 + wave * 5 + mix) >>> 0) % 4);
  if (pick === currentWeaponIdx) {
    return 1 + (pick % 4);
  }
  return pick;
}

/* @fogger:critical */
export function computeLeaderboardSeal(
  score: number,
  kills: number,
  wave: number,
  headshots: number
): string {
  let acc = ((score * 41) ^ (kills * 17) ^ (wave * 257) ^ 0x6c5a) | 0;
  for (let i = 0; i < SEAL_ROUNDS.length; i++) {
    const r = SEAL_ROUNDS[i];
    if ((i & 1) === 0) {
      acc = ((acc + r * (headshots + 5)) ^ ((score + i * 13) * 7)) | 0;
    } else {
      acc = ((acc - r * 3) ^ ((kills + wave) * 29)) | 0;
    }
  }
  const hex = (acc >>> 0).toString(16).padStart(8, "0");
  return SEAL_PREFIX + "-" + hex;
}
