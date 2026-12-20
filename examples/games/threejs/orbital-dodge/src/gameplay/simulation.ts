import { calculateDamage, computeScoreSignature, deriveSessionToken } from "../anticheat/security";

export interface Obstacle {
  x: number;
  y: number;
  z: number;
  speed: number;
}

export interface GameState {
  playerId: string;
  playerX: number;
  playerY: number;
  hp: number;
  shield: number;
  score: number;
  wave: number;
  ticks: number;
  hits: number;
  obstacles: Obstacle[];
  sessionToken: string;
  scoreSignature: string;
}

export function createInitialState(playerId: string, obstacleCount = 64): GameState {
  const obstacles: Obstacle[] = [];
  let rng = 0x13579bdf;
  for (let i = 0; i < obstacleCount; i++) {
    rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
    const x = ((rng % 2000) / 1000 - 1) * 14;
    rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
    const y = ((rng % 2000) / 1000 - 1) * 8;
    const z = -10 - (i % 40) * 1.8;
    const speed = 7 + (i % 9);
    obstacles.push({ x, y, z, speed });
  }

  return {
    playerId,
    playerX: 0,
    playerY: 0,
    hp: 100,
    shield: 40,
    score: 0,
    wave: 1,
    ticks: 0,
    hits: 0,
    obstacles,
    sessionToken: deriveSessionToken(playerId, 1),
    scoreSignature: computeScoreSignature(0, 0, 0),
  };
}

export function stepSimulation(state: GameState, dt: number, inputX: number, inputY: number): void {
  state.ticks += 1;
  state.playerX = Math.max(-10, Math.min(10, state.playerX + inputX * 9 * dt));
  state.playerY = Math.max(-6, Math.min(6, state.playerY + inputY * 9 * dt));

  for (let i = 0; i < state.obstacles.length; i++) {
    const ob = state.obstacles[i];
    ob.z += ob.speed * dt;
    if (ob.z > 4) {
      ob.z = -72;
      state.score += 10;
    }

    const dx = ob.x - state.playerX;
    const dy = ob.y - state.playerY;
    const dz = ob.z;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist < 1.65) {
      const dmg = calculateDamage(dist, ob.speed, state.shield);
      if (dmg > 0) {
        state.hp = Math.max(0, state.hp - dmg);
        state.shield = Math.max(0, state.shield - 4);
        state.hits += 1;
        ob.z = -72;
      }
    }
  }

  const nextWave = 1 + Math.floor(state.score / 500);
  if (nextWave !== state.wave) {
    state.wave = nextWave;
    state.sessionToken = deriveSessionToken(state.playerId, state.wave);
  }

  state.scoreSignature = computeScoreSignature(state.score, state.ticks, state.hits);
}
