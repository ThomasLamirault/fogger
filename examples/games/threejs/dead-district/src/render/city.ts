import * as THREE from "three";
import {
  CITY_HALF_SIZE,
  PLAYER_EYE_HEIGHT,
  type BuildingBox,
  type DeadDistrictState,
  type TracerEvent,
} from "../gameplay/simulation";
import { WEAPONS } from "../gameplay/weapons";
import { createDropBeaconMaterial } from "../shaders/beacon";

interface ZombieVisual {
  group: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  headMat: THREE.MeshStandardMaterial;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  baseBodyColor: number;
  baseHeadColor: number;
}

interface DropVisual {
  group: THREE.Group;
  beaconMat: THREE.ShaderMaterial;
  gunMesh: THREE.Mesh;
}

interface ActiveTracer {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  ttl: number;
}

export interface CityRenderer {
  updateScene: (state: DeadDistrictState, tracers: TracerEvent[], dt: number) => void;
}

function createZombieVisual(kind: 0 | 1 | 2): ZombieVisual {
  const group = new THREE.Group();
  const baseBodyColor = kind === 2 ? 0x3b1d5e : kind === 1 ? 0x7c2d12 : 0x2d4a36;
  const baseHeadColor = kind === 2 ? 0x5c7c48 : kind === 1 ? 0x8ca86c : 0x6c8c58;
  const scale = kind === 2 ? 1.24 : kind === 1 ? 0.94 : 1.0;

  const bodyMat = new THREE.MeshStandardMaterial({ color: baseBodyColor, roughness: 0.85 });
  const headMat = new THREE.MeshStandardMaterial({ color: baseHeadColor, roughness: 0.75 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: kind === 2 ? 0xe879f9 : 0xff2244 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.76, 0.34), bodyMat);
  torso.position.y = 1.08;
  group.add(torso);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), headMat);
  head.position.y = 1.66;
  group.add(head);

  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.04), eyeMat);
  eyeL.position.set(-0.1, 1.7, 0.21);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.1;
  group.add(eyeL, eyeR);

  // Outstretched zombie arms
  const armGeo = new THREE.BoxGeometry(0.18, 0.18, 0.68);
  const leftArm = new THREE.Mesh(armGeo, headMat);
  leftArm.position.set(-0.4, 1.28, 0.34);
  const rightArm = new THREE.Mesh(armGeo, headMat);
  rightArm.position.set(0.4, 1.28, 0.34);
  group.add(leftArm, rightArm);

  const legGeo = new THREE.BoxGeometry(0.22, 0.68, 0.24);
  const leftLeg = new THREE.Mesh(legGeo, bodyMat);
  leftLeg.position.set(-0.17, 0.34, 0);
  const rightLeg = new THREE.Mesh(legGeo, bodyMat);
  rightLeg.position.set(0.17, 0.34, 0);
  group.add(leftLeg, rightLeg);

  group.scale.setScalar(scale);
  return {
    group,
    bodyMat,
    headMat,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    baseBodyColor,
    baseHeadColor,
  };
}

function buildCityEnvironment(scene: THREE.Scene, buildings: readonly BuildingBox[]): void {
  // Asphalt ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(CITY_HALF_SIZE * 2.4, CITY_HALF_SIZE * 2.4),
    new THREE.MeshStandardMaterial({ color: 0x111622, roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // Road lane dashes (batched via InstancedMesh for 60/120 FPS hot path)
  const dashGeo = new THREE.PlaneGeometry(0.35, 3.2);
  const dashMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
  const dashCoords: Array<[number, number, number]> = [];
  for (let lane = -40; lane <= 40; lane += 20) {
    for (let pos = -48; pos <= 48; pos += 8) {
      dashCoords.push([lane, pos, 0]);
      dashCoords.push([pos, lane, Math.PI / 2]);
    }
  }
  const dashMesh = new THREE.InstancedMesh(dashGeo, dashMat, dashCoords.length);
  const dummy = new THREE.Object3D();
  dashCoords.forEach(([x, z, rot], i) => {
    dummy.position.set(x, 0.02, z);
    dummy.rotation.set(-Math.PI / 2, 0, rot);
    dummy.updateMatrix();
    dashMesh.setMatrixAt(i, dummy.matrix);
  });
  dashMesh.instanceMatrix.needsUpdate = true;
  scene.add(dashMesh);

  // City buildings + lit windows
  const windowGeo = new THREE.PlaneGeometry(1.1, 1.3);
  const windowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const windowPositions: Array<{ x: number; y: number; z: number; ry: number }> = [];

  buildings.forEach((b, bIdx) => {
    const w = b.maxX - b.minX;
    const d = b.maxZ - b.minZ;
    const cx = (b.minX + b.maxX) * 0.5;
    const cz = (b.minZ + b.maxZ) * 0.5;

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, b.height, d),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.85, metalness: 0.15 })
    );
    mesh.position.set(cx, b.height * 0.5, cz);
    scene.add(mesh);

    // Sidewalk curb around each building
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(w + 1.4, 0.16, d + 1.4),
      new THREE.MeshStandardMaterial({ color: 0x273142, roughness: 0.9 })
    );
    curb.position.set(cx, 0.08, cz);
    scene.add(curb);

    // Procedural lit windows on 4 faces
    const floors = Math.floor((b.height - 2) / 3);
    for (let f = 0; f < floors; f++) {
      const wy = 2.6 + f * 3.0;
      for (let col = -1; col <= 1; col++) {
        if (((bIdx * 13 + f * 7 + col * 5) & 3) === 0) {
          windowPositions.push({ x: cx + col * 2.8, y: wy, z: b.maxZ + 0.04, ry: 0 });
        }
        if (((bIdx * 11 + f * 3 + col * 7) & 3) === 1) {
          windowPositions.push({ x: cx + col * 2.8, y: wy, z: b.minZ - 0.04, ry: Math.PI });
        }
        if (((bIdx * 17 + f * 5 + col * 3) & 3) === 2) {
          windowPositions.push({ x: b.maxX + 0.04, y: wy, z: cz + col * 2.8, ry: Math.PI / 2 });
        }
        if (((bIdx * 19 + f * 11 + col * 2) & 3) === 3) {
          windowPositions.push({ x: b.minX - 0.04, y: wy, z: cz + col * 2.8, ry: -Math.PI / 2 });
        }
      }
    }
  });

  if (windowPositions.length > 0) {
    const winInst = new THREE.InstancedMesh(windowGeo, windowMat, windowPositions.length);
    windowPositions.forEach((wp, i) => {
      dummy.position.set(wp.x, wp.y, wp.z);
      dummy.rotation.set(0, wp.ry, 0);
      dummy.updateMatrix();
      winInst.setMatrixAt(i, dummy.matrix);
    });
    winInst.instanceMatrix.needsUpdate = true;
    scene.add(winInst);
  }

  // Perimeter city walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95 });
  const span = CITY_HALF_SIZE * 2;
  const walls: Array<[number, number, number, number]> = [
    [0, -CITY_HALF_SIZE - 0.5, span, 1],
    [0, CITY_HALF_SIZE + 0.5, span, 1],
    [-CITY_HALF_SIZE - 0.5, 0, 1, span],
    [CITY_HALF_SIZE + 0.5, 0, 1, span],
  ];
  for (const [wx, wz, ww, wd] of walls) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(ww, 5, wd), wallMat);
    m.position.set(wx, 2.5, wz);
    scene.add(m);
  }

  // Streetlamp posts + glowing bulbs at plaza corners
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  const lampCoords: Array<[number, number]> = [
    [-11, -11],
    [11, -11],
    [-11, 11],
    [11, 11],
    [-31, 0],
    [31, 0],
    [0, -31],
    [0, 31],
  ];
  for (const [lx, lz] of lampCoords) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6.2, 6), poleMat);
    pole.position.set(lx, 3.1, lz);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), bulbMat);
    bulb.position.set(lx, 6.3, lz);
    scene.add(pole, bulb);
  }
}

export function createCityRenderer(
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  buildings: readonly BuildingBox[]
): CityRenderer {
  scene.background = new THREE.Color(0x070b14);
  scene.fog = new THREE.FogExp2(0x070b14, 0.022);

  const moon = new THREE.DirectionalLight(0x93c5fd, 1.55);
  moon.position.set(22, 36, 18);
  scene.add(moon);
  scene.add(new THREE.HemisphereLight(0x475569, 0x0f172a, 1.05));

  buildCityEnvironment(scene, buildings);

  // First-person weapon viewmodel attached to camera
  const weaponPivot = new THREE.Group();
  const gunBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 });
  const gunAccentMat = new THREE.MeshStandardMaterial({
    color: WEAPONS[0].color,
    emissive: WEAPONS[0].color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const gunBody = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.46), gunBodyMat);
  const gunBarrel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.42), gunBodyMat);
  gunBarrel.position.set(0, 0.03, -0.34);
  const gunStripe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, 0.24), gunAccentMat);
  gunStripe.position.set(0, 0.05, -0.05);

  const muzzleLight = new THREE.PointLight(0xfef08a, 0, 8);
  muzzleLight.position.set(0, 0.04, -0.62);

  weaponPivot.add(gunBody, gunBarrel, gunStripe, muzzleLight);
  weaponPivot.position.set(0.28, -0.24, -0.48);
  camera.add(weaponPivot);
  scene.add(camera);

  const zombieMeshes = new Map<number, ZombieVisual>();
  const dropMeshes = new Map<number, DropVisual>();
  const activeTracers: ActiveTracer[] = [];
  let lastWeaponIdx = -1;

  /* @fogger:hot */
  function updateScene(state: DeadDistrictState, tracers: TracerEvent[], dt: number): void {
    // 1. Update FPS camera transform
    camera.position.set(state.playerX, state.playerY + PLAYER_EYE_HEIGHT, state.playerZ);
    camera.rotation.order = "YXZ";
    camera.rotation.y = state.yaw;
    camera.rotation.x = state.pitch;

    // 2. Adapt viewmodel appearance when weapon switches
    if (state.weaponIndex !== lastWeaponIdx) {
      lastWeaponIdx = state.weaponIndex;
      const spec = WEAPONS[state.weaponIndex];
      gunAccentMat.color.setHex(spec.color);
      gunAccentMat.emissive.setHex(spec.color);
      gunBarrel.scale.z = spec.id === 0 ? 0.55 : spec.id === 2 ? 1.25 : 1.05;
      gunBody.scale.x = spec.id === 2 || spec.id === 4 ? 1.25 : 1.0;
    }

    // Recoil + reload tilt animation
    const reloadRatio =
      state.reloadTimer > 0
        ? Math.sin((state.reloadTimer / WEAPONS[state.weaponIndex].reloadSec) * Math.PI)
        : 0;
    weaponPivot.position.set(0.28, -0.24 - reloadRatio * 0.12, -0.48 + state.recoil * 0.11);
    weaponPivot.rotation.set(state.recoil * 0.22 - reloadRatio * 0.55, 0, reloadRatio * 0.35);
    muzzleLight.intensity = tracers.length > 0 ? 5.0 : Math.max(0, muzzleLight.intensity - dt * 45);

    // 3. Sync zombies
    const aliveIds = new Set<number>();
    for (let i = 0; i < state.zombies.length; i++) {
      const z = state.zombies[i];
      aliveIds.add(z.id);
      let vis = zombieMeshes.get(z.id);
      if (!vis) {
        vis = createZombieVisual(z.kind);
        zombieMeshes.set(z.id, vis);
        scene.add(vis.group);
      }
      vis.group.position.set(z.x, 0, z.z);
      vis.group.rotation.y = z.yaw;

      const sway = Math.sin(z.stridePhase);
      vis.leftLeg.rotation.x = sway * 0.45;
      vis.rightLeg.rotation.x = -sway * 0.45;
      vis.leftArm.rotation.x = sway * 0.15;
      vis.rightArm.rotation.x = -sway * 0.15;

      if (z.hitFlash > 0) {
        vis.bodyMat.color.setHex(0xef4444);
        vis.headMat.color.setHex(0xfca5a5);
      } else {
        vis.bodyMat.color.setHex(vis.baseBodyColor);
        vis.headMat.color.setHex(vis.baseHeadColor);
      }
    }
    for (const [id, vis] of zombieMeshes.entries()) {
      if (!aliveIds.has(id)) {
        scene.remove(vis.group);
        zombieMeshes.delete(id);
      }
    }

    // 4. Sync weapon drop beacons
    const dropIds = new Set<number>();
    for (let i = 0; i < state.drops.length; i++) {
      const drop = state.drops[i];
      dropIds.add(drop.id);
      let vis = dropMeshes.get(drop.id);
      if (!vis) {
        const spec = WEAPONS[drop.weaponIndex];
        const group = new THREE.Group();
        const beaconMat = createDropBeaconMaterial(spec.color);
        const beacon = new THREE.Mesh(
          new THREE.CylinderGeometry(0.42, 0.55, 2.2, 12, 1, true),
          beaconMat
        );
        beacon.position.y = 1.1;
        const gunMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 0.22, 0.72),
          new THREE.MeshStandardMaterial({
            color: spec.color,
            emissive: spec.color,
            emissiveIntensity: 0.65,
          })
        );
        gunMesh.position.y = 0.75;
        group.add(beacon, gunMesh);
        group.position.set(drop.x, 0, drop.z);
        vis = { group, beaconMat, gunMesh };
        dropMeshes.set(drop.id, vis);
        scene.add(group);
      }
      vis.beaconMat.uniforms.uTime.value = state.elapsed;
      vis.gunMesh.rotation.y = state.elapsed * 2.4;
      vis.gunMesh.position.y = 0.75 + Math.sin(state.elapsed * 3.5) * 0.14;
    }
    for (const [id, vis] of dropMeshes.entries()) {
      if (!dropIds.has(id)) {
        scene.remove(vis.group);
        dropMeshes.delete(id);
      }
    }

    // 5. Spawn & fade bullet tracers
    for (let i = 0; i < tracers.length; i++) {
      const tr = tracers[i];
      const geom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(tr.x0, tr.y0, tr.z0),
        new THREE.Vector3(tr.x1, tr.y1, tr.z1),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: tr.hit ? 0xfde047 : tr.color,
        transparent: true,
        opacity: 0.9,
      });
      const line = new THREE.Line(geom, mat);
      scene.add(line);
      activeTracers.push({ line, mat, ttl: 0.08 });
    }
    for (let i = activeTracers.length - 1; i >= 0; i--) {
      const at = activeTracers[i];
      at.ttl -= dt;
      if (at.ttl <= 0) {
        scene.remove(at.line);
        at.line.geometry.dispose();
        at.mat.dispose();
        activeTracers.splice(i, 1);
      } else {
        at.mat.opacity = at.ttl / 0.08;
      }
    }
  }

  return { updateScene };
}
