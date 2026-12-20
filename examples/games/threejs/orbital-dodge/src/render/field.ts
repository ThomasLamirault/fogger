import * as THREE from "three";
import type { Obstacle } from "../gameplay/simulation";

export interface FieldRenderer {
  mesh: THREE.InstancedMesh;
  updateInstances: (obstacles: Obstacle[], elapsed: number) => void;
}

/* @fogger:hot */
export function createAsteroidField(count: number): FieldRenderer {
  const geometry = new THREE.IcosahedronGeometry(0.55, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.65,
    metalness: 0.25,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D();

  /* @fogger:hot */
  function updateInstances(obstacles: Obstacle[], elapsed: number): void {
    for (let i = 0; i < obstacles.length; i++) {
      const ob = obstacles[i];
      dummy.position.set(ob.x, ob.y, ob.z);
      dummy.rotation.set(elapsed * 0.7 + i * 0.1, elapsed * 0.5 + i * 0.2, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  return { mesh, updateInstances };
}
