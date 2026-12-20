export class SeededPrng {
  private state: number;
  private readonly usedIdents = new Set<string>();
  private identCounter = 0;

  constructor(seedHex: string, discriminator = "") {
    this.state = fnv1a32(`${seedHex}:${discriminator}`);
    if (this.state === 0) {
      this.state = 0x6d2b79f5;
    }
  }

  nextUint32(): number {
    this.state = (this.state + 0x6d2b79f5) | 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) >>> 0;
  }

  int(min: number, maxInclusive: number): number {
    if (maxInclusive <= min) return min;
    const span = maxInclusive - min + 1;
    return min + (this.nextUint32() % span);
  }

  shuffle<T>(items: T[]): T[] {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = this.int(0, i);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  ident(prefix = "_0x"): string {
    for (let attempt = 0; attempt < 1000; attempt++) {
      const n = (this.nextUint32() ^ (++this.identCounter * 0x9e3779b1)) >>> 0;
      const suffix = (n & 0xffffff).toString(16).padStart(4, "0");
      const candidate = `${prefix}${suffix}`;
      if (!this.usedIdents.has(candidate)) {
        this.usedIdents.add(candidate);
        return candidate;
      }
    }
    const fallback = `${prefix}${++this.identCounter}`;
    this.usedIdents.add(fallback);
    return fallback;
  }
}

export function fnv1a32(input: string | Uint8Array): number {
  let hash = 0x811c9dc5;
  if (typeof input === "string") {
    for (let i = 0; i < input.length; i++) {
      hash ^= input.charCodeAt(i) & 0xff;
      hash = Math.imul(hash, 0x01000193);
    }
  } else {
    for (let i = 0; i < input.length; i++) {
      hash ^= input[i];
      hash = Math.imul(hash, 0x01000193);
    }
  }
  return hash >>> 0;
}
