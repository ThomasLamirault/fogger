export interface WeaponSpec {
  id: number;
  name: string;
  shortName: string;
  damage: number;
  magSize: number;
  reloadSec: number;
  fireInterval: number;
  pellets: number;
  spread: number;
  range: number;
  auto: boolean;
  color: number;
}

/**
 * 5 distinct FPS weapons. Reserve ammunition is infinite for every weapon;
 * players only reload when their current magazine runs empty (or on manual R).
 */
export const WEAPONS: readonly WeaponSpec[] = [
  {
    id: 0,
    name: "M9 SIDEARM",
    shortName: "M9",
    damage: 34,
    magSize: 12,
    reloadSec: 1.05,
    fireInterval: 0.22,
    pellets: 1,
    spread: 0.012,
    range: 62,
    auto: false,
    color: 0x94a3b8,
  },
  {
    id: 1,
    name: "VECTOR SMG",
    shortName: "SMG",
    damage: 24,
    magSize: 32,
    reloadSec: 1.35,
    fireInterval: 0.085,
    pellets: 1,
    spread: 0.032,
    range: 52,
    auto: true,
    color: 0x38bdf8,
  },
  {
    id: 2,
    name: "M870 SHOTGUN",
    shortName: "SHOTGUN",
    damage: 24,
    magSize: 6,
    reloadSec: 1.7,
    fireInterval: 0.68,
    pellets: 6,
    spread: 0.085,
    range: 34,
    auto: false,
    color: 0xf59e0b,
  },
  {
    id: 3,
    name: "MK-18 ASSAULT",
    shortName: "RIFLE",
    damage: 38,
    magSize: 28,
    reloadSec: 1.55,
    fireInterval: 0.12,
    pellets: 1,
    spread: 0.02,
    range: 74,
    auto: true,
    color: 0x4ade80,
  },
  {
    id: 4,
    name: "PULSE CARBINE",
    shortName: "PLASMA",
    damage: 66,
    magSize: 16,
    reloadSec: 1.75,
    fireInterval: 0.24,
    pellets: 1,
    spread: 0.008,
    range: 85,
    auto: true,
    color: 0xe879f9,
  },
];
