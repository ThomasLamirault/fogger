import * as THREE from "three";
import {
  createInitialGameState,
  stepGameSimulation,
  WAVE_INTERVAL_SEC,
  type DeadDistrictState,
  type PlayerInput,
} from "./gameplay/simulation";
import { WEAPONS } from "./gameplay/weapons";
import { createCityRenderer } from "./render/city";

interface DeadDistrictBenchHandle {
  ready: boolean;
  webglError: string | null;
  runFrames: (count: number) => {
    avgFrameMs: number;
    score: number;
    kills: number;
    wave: number;
    seal: string;
  };
}

function boot(): void {
  const elScore = document.getElementById("score-val");
  const elCombo = document.getElementById("combo-val");
  const elKills = document.getElementById("kills-val");
  const elHs = document.getElementById("hs-val");
  const elAlive = document.getElementById("alive-val");
  const elSeal = document.getElementById("seal-val");
  const elWave = document.getElementById("wave-val");
  const elWaveCd = document.getElementById("wave-cd");
  const elHp = document.getElementById("hp-val");
  const elHpBar = document.getElementById("hp-bar");
  const elWeaponName = document.getElementById("weapon-name");
  const elAmmo = document.getElementById("ammo-val");
  const elReloadWrap = document.getElementById("reload-bar-wrap");
  const elReloadBar = document.getElementById("reload-bar");
  const elSlots = document.getElementById("weapon-slots");
  const elCrosshair = document.getElementById("crosshair");
  const elDamageFlash = document.getElementById("damage-flash");
  const elBanner = document.getElementById("banner");
  const elOverlay = document.getElementById("overlay");
  const elOverlayMsg = document.getElementById("overlay-msg");
  const elPlayBtn = document.getElementById("play-btn");

  let state: DeadDistrictState = createInitialGameState();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    180
  );
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  const city = createCityRenderer(scene, camera, state.buildings);

  const keys = new Set<string>();
  let mouseDown = false;
  let semiShotQueued = false;
  let reloadQueued = false;
  let weaponSelectQueued = -1;
  let pointerLocked = false;
  let bannerTimer = 0;
  let hitMarkerTimer = 0;
  let damageFlashTimer = 0;

  function showBanner(text: string): void {
    if (!elBanner) return;
    elBanner.textContent = text;
    elBanner.style.opacity = "1";
    bannerTimer = 2.4;
  }

  function resetMatch(): void {
    state = createInitialGameState();
    mouseDown = false;
    semiShotQueued = false;
    reloadQueued = false;
    weaponSelectQueued = -1;
    bannerTimer = 0;
    hitMarkerTimer = 0;
    damageFlashTimer = 0;
    if (elBanner) elBanner.style.opacity = "0";
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.addEventListener("keydown", (e) => {
    keys.add(e.code);
    if (e.code === "KeyR") reloadQueued = true;
    if (e.code === "Digit1") weaponSelectQueued = 0;
    if (e.code === "Digit2") weaponSelectQueued = 1;
    if (e.code === "Digit3") weaponSelectQueued = 2;
    if (e.code === "Digit4") weaponSelectQueued = 3;
    if (e.code === "Digit5") weaponSelectQueued = 4;
  });
  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });

  window.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || !pointerLocked) return;
    mouseDown = true;
    semiShotQueued = true;
  });
  window.addEventListener("mouseup", (e) => {
    if (e.button === 0) mouseDown = false;
  });

  window.addEventListener("mousemove", (e) => {
    if (!pointerLocked || !state.alive) return;
    const sens = 0.0022;
    state.yaw -= e.movementX * sens;
    state.pitch = Math.max(-1.25, Math.min(1.25, state.pitch - e.movementY * sens));
  });

  document.addEventListener("pointerlockchange", () => {
    pointerLocked = document.pointerLockElement === renderer.domElement;
    if (!pointerLocked && elOverlay && state.alive) {
      elOverlay.classList.remove("hidden");
    }
  });

  elPlayBtn?.addEventListener("click", () => {
    if (!state.alive) {
      resetMatch();
    }
    elOverlay?.classList.add("hidden");
    renderer.domElement.requestPointerLock?.();
  });

  function readInput(): PlayerInput {
    const forward =
      (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) -
      (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
    const strafe =
      (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) -
      (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
    const weapon = WEAPONS[state.weaponIndex];
    const fire = weapon.auto ? mouseDown : semiShotQueued;
    const input: PlayerInput = {
      forward,
      strafe,
      jump: keys.has("Space"),
      fire,
      reload: reloadQueued,
      selectWeapon: weaponSelectQueued,
    };
    semiShotQueued = false;
    reloadQueued = false;
    weaponSelectQueued = -1;
    return input;
  }

  function updateHud(dt: number): void {
    const w = WEAPONS[state.weaponIndex];
    if (elScore) elScore.textContent = String(state.score);
    if (elCombo) elCombo.textContent = state.combo > 1 ? `×${state.combo}` : "";
    if (elKills) elKills.textContent = String(state.kills);
    if (elHs) elHs.textContent = String(state.headshots);
    if (elAlive) elAlive.textContent = String(state.zombies.length);
    if (elSeal) elSeal.textContent = state.leaderboardSeal;
    if (elWave) elWave.textContent = String(state.wave);
    if (elWaveCd) {
      const remain = Math.max(0, WAVE_INTERVAL_SEC - state.waveTimer);
      elWaveCd.textContent = `${remain.toFixed(1)}s`;
    }
    if (elHp) elHp.textContent = String(state.hp);
    if (elHpBar) elHpBar.style.width = `${state.hp}%`;
    if (elWeaponName) elWeaponName.textContent = w.name;
    if (elAmmo) {
      elAmmo.textContent = state.reloadTimer > 0 ? "RELOAD" : String(state.magAmmo);
    }
    if (elReloadWrap && elReloadBar) {
      if (state.reloadTimer > 0) {
        elReloadWrap.style.opacity = "1";
        const pct = Math.max(0, Math.min(100, (1 - state.reloadTimer / w.reloadSec) * 100));
        elReloadBar.style.width = `${pct}%`;
      } else {
        elReloadWrap.style.opacity = "0";
      }
    }
    if (elSlots) {
      const unlockedList = WEAPONS.filter((_, i) => state.unlockedWeapons[i])
        .map((spec) =>
          spec.id === state.weaponIndex
            ? `[${spec.id + 1}]*${spec.shortName}*`
            : `[${spec.id + 1}] ${spec.shortName}`
        )
        .join(" · ");
      elSlots.textContent = `${unlockedList} · [R] Recharger`;
    }

    if (bannerTimer > 0) {
      bannerTimer -= dt;
      if (bannerTimer <= 0 && elBanner) elBanner.style.opacity = "0";
    }
    if (hitMarkerTimer > 0) {
      hitMarkerTimer -= dt;
      if (hitMarkerTimer <= 0) elCrosshair?.classList.remove("hit");
    }
    if (damageFlashTimer > 0) {
      damageFlashTimer -= dt;
      if (damageFlashTimer <= 0 && elDamageFlash) elDamageFlash.style.opacity = "0";
    }
  }

  /* @fogger:hot */
  function tickFrame(dt: number, input: PlayerInput): void {
    const events = stepGameSimulation(state, dt, input);
    city.updateScene(state, events.tracers, dt);
    renderer.render(scene, camera);

    if (events.hitMarker) {
      elCrosshair?.classList.add("hit");
      hitMarkerTimer = 0.1;
    }
    if (events.playerDamaged && elDamageFlash) {
      elDamageFlash.style.opacity = "1";
      damageFlashTimer = 0.18;
    }
    if (events.waveAdvanced) {
      showBanner(`VAGUE ${state.wave} — LA HORDE GROSSIT !`);
    } else if (events.pickedWeapon >= 0) {
      showBanner(`ARME RAMASSÉE : ${WEAPONS[events.pickedWeapon].name}`);
    }

    if (!state.alive && elOverlay && elOverlayMsg && elPlayBtn) {
      document.exitPointerLock?.();
      elOverlayMsg.innerHTML = `<strong>GAME OVER</strong><br/>Score : <strong>${state.score}</strong> · Kills : ${state.kills} · Vague : ${state.wave}<br/>Seal : <code>${state.leaderboardSeal}</code>`;
      elPlayBtn.textContent = "REJOUER";
      elOverlay.classList.remove("hidden");
    }
  }

  let lastTs = performance.now();
  let rafId = 0;
  function animate(now: number): void {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (pointerLocked && state.alive) {
      tickFrame(dt, readInput());
    } else {
      city.updateScene(state, [], dt);
      renderer.render(scene, camera);
    }
    updateHud(dt);
    rafId = requestAnimationFrame(animate);
  }

  const bench: DeadDistrictBenchHandle = {
    ready: true,
    webglError: null,
    runFrames(count: number) {
      cancelAnimationFrame(rafId);
      resetMatch();
      const emptyInput: PlayerInput = {
        forward: 0,
        strafe: 0,
        jump: false,
        fire: false,
        reload: false,
        selectWeapon: -1,
      };
      const times: number[] = [];
      for (let i = 0; i < count; i++) {
        // Aim at nearest zombie and fire periodically for deterministic bench coverage
        if (state.zombies.length > 0) {
          const z = state.zombies[0];
          state.yaw = Math.atan2(-(z.x - state.playerX), -(z.z - state.playerZ));
          state.pitch = 0;
        }
        const s0 = performance.now();
        tickFrame(1 / 60, { ...emptyInput, fire: i % 8 === 0 });
        times.push(performance.now() - s0);
      }
      const avgFrameMs = times.reduce((a, b) => a + b, 0) / Math.max(1, times.length);
      return {
        avgFrameMs,
        score: state.score,
        kills: state.kills,
        wave: state.wave,
        seal: state.leaderboardSeal,
      };
    },
  };

  (window as unknown as Record<string, unknown>).__DEAD_DISTRICT_BENCH__ = bench;
  rafId = requestAnimationFrame(animate);
}

boot();
