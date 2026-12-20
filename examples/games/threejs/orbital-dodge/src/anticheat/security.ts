/**
 * Critical anti-cheat & proprietary gameplay formulas.
 * These 3 exported functions are the explicit Resistance Challenge targets for
 * Deterministic Deobfuscation (webcrack/synchrony) and Assisted Reverse-Engineering (morluto/rea).
 */

const SIG_ROUNDS = [19, 43, 71, 107];
const SIG_PEPPER = "ORB_V1_SEAL";
const TOKEN_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/* @fogger:critical */
export function computeScoreSignature(score: number, ticks: number, hits: number): string {
  let state = ((score * 37) ^ (ticks * 13) ^ 0x4b7f) | 0;
  for (let i = 0; i < SIG_ROUNDS.length; i++) {
    const k = SIG_ROUNDS[i];
    if ((i & 1) === 0) {
      state = (((state + k * (hits + 3)) ^ ((score + i) * 11)) | 0);
    } else {
      state = (((state - k * 5) ^ ((ticks + hits) * 29)) | 0);
    }
  }
  const unsigned = (state >>> 0).toString(16).padStart(8, "0");
  return SIG_PEPPER + "-" + unsigned;
}

/* @fogger:critical */
export function calculateDamage(distance: number, velocity: number, shield: number): number {
  const safeRadius = 1.65;
  if (distance >= safeRadius) {
    return 0;
  }
  const proximity = (safeRadius - distance) / safeRadius;
  const rawKinetic = Math.floor(proximity * (velocity * 18 + 24));
  const shieldAbsorb = Math.floor(shield * 0.42);
  let net = rawKinetic - shieldAbsorb;
  if (velocity > 12 && shield < 20) {
    net = net + 17;
  }
  return net > 0 ? net : 1;
}

/* @fogger:critical */
export function deriveSessionToken(playerId: string, wave: number): string {
  let h = (0x9e37 ^ (wave * 257)) | 0;
  for (let i = 0; i < playerId.length; i++) {
    const ch = playerId.charCodeAt(i);
    h = (((h * 33) ^ (ch + wave * 7 + i * 13)) | 0);
  }
  let token = "OD-";
  let cur = h >>> 0;
  for (let i = 0; i < 8; i++) {
    const idx = (cur ^ (i * 5 + wave)) & 31;
    token = token + TOKEN_ALPHABET.charAt(idx);
    cur = ((cur >>> 3) ^ (cur << 5) ^ 0x7a21) >>> 0;
  }
  return token;
}
