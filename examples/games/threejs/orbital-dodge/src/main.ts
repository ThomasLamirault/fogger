import * as THREE from "three";
import { createInitialState, stepSimulation } from "./gameplay/simulation";
import { createAsteroidField } from "./render/field";
import { createShieldMaterial } from "./shaders/shield";

interface BenchHandle {
  ready: boolean;
  webglError: string | null;
  frameTimesMs: number[];
  runFrames: (count: number) => {
    avgFrameMs: number;
    score: number;
    signature: string;
    token: string;
  };
}

function boot(): void {
  const hud = document.getElementById("hud");
  let state = createInitialState("PILOT_042", 600);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050816);

  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.5, 9);
  camera.lookAt(0, 0, -10);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  const keyLight = new THREE.DirectionalLight(0x93c5fd, 2.2);
  keyLight.position.set(6, 10, 8);
  scene.add(keyLight);
  scene.add(new THREE.AmbientLight(0x334155, 0.9));

  const shieldMat = createShieldMaterial();
  const ship = new THREE.Mesh(new THREE.OctahedronGeometry(0.8, 1), shieldMat);
  scene.add(ship);

  const field = createAsteroidField(state.obstacles.length);
  scene.add(field.mesh);

  let inputX = 0;
  let inputY = 0;
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a") inputX = -1;
    if (e.key === "ArrowRight" || e.key === "d") inputX = 1;
    if (e.key === "ArrowUp" || e.key === "w") inputY = 1;
    if (e.key === "ArrowDown" || e.key === "s") inputY = -1;
  });
  window.addEventListener("keyup", () => {
    inputX = 0;
    inputY = 0;
  });

  let elapsed = 0;
  const frameTimesMs: number[] = [];

  /* @fogger:hot */
  function tickFrame(dt: number): void {
    const t0 = performance.now();
    elapsed += dt;
    stepSimulation(state, dt, inputX, inputY);
    ship.position.set(state.playerX, state.playerY, 0);
    shieldMat.uniforms.uTime.value = elapsed;
    shieldMat.uniforms.uDanger.value = 1 - state.hp / 100;
    field.updateInstances(state.obstacles, elapsed);
    renderer.render(scene, camera);
    frameTimesMs.push(performance.now() - t0);
    if (frameTimesMs.length > 240) frameTimesMs.shift();
  }

  let lastTs = performance.now();
  let rafId = 0;
  function animate(now: number): void {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    tickFrame(dt);
    if (hud) {
      hud.textContent = `HP ${state.hp} | SHD ${state.shield} | SCORE ${state.score} | W${state.wave} | ${state.sessionToken} | ${state.scoreSignature}`;
    }
    rafId = requestAnimationFrame(animate);
  }

  const bench: BenchHandle = {
    ready: true,
    webglError: null,
    frameTimesMs,
    runFrames(count: number) {
      cancelAnimationFrame(rafId);
      state = createInitialState("PILOT_042", 600);
      elapsed = 0;
      inputX = 0;
      inputY = 0;
      const localTimes: number[] = [];
      for (let i = 0; i < count; i++) {
        const s0 = performance.now();
        tickFrame(1 / 60);
        localTimes.push(performance.now() - s0);
      }
      const avgFrameMs = localTimes.reduce((a, b) => a + b, 0) / Math.max(1, localTimes.length);
      return {
        avgFrameMs,
        score: state.score,
        signature: state.scoreSignature,
        token: state.sessionToken,
      };
    },
  };

  (window as unknown as Record<string, unknown>).__ORBITAL_BENCH__ = bench;
  rafId = requestAnimationFrame(animate);
}

boot();
