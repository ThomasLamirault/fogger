import * as THREE from "three";

export interface DropBeaconShaderSpec {
  vertexShader: string;
  fragmentShader: string;
}

export function getDropBeaconShaderSpec(): DropBeaconShaderSpec {
  return {
    vertexShader: /* glsl */ `
      // Dead District proprietary weapon drop holographic beacon
      #include <common>
      uniform float uTime;
      varying vec2 vUv;
      varying float vHeight;
      void main() {
        /* gentle vertical breathing wave */
        vUv = uv;
        vHeight = position.y;
        vec3 p = position;
        p.x *= 1.0 + 0.08 * sin(uTime * 4.5 + position.y * 5.0);
        p.z *= 1.0 + 0.08 * cos(uTime * 4.5 + position.y * 5.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      // Dead District weapon drop beacon fragment
      #include <common>
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying float vHeight;
      void main() {
        float scan = 0.55 + 0.45 * sin(vUv.y * 28.0 - uTime * 7.0);
        float fade = smoothstep(1.0, 0.05, vUv.y);
        float alpha = fade * (0.28 + 0.48 * scan);
        gl_FragColor = vec4(uColor * (0.85 + 0.35 * scan), alpha);
      }
    `,
  };
}

export function createDropBeaconMaterial(colorHex: number): THREE.ShaderMaterial {
  const spec = getDropBeaconShaderSpec();
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
    },
    vertexShader: spec.vertexShader,
    fragmentShader: spec.fragmentShader,
  });
}
