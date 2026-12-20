import * as THREE from "three";

export interface ShieldShaderSpec {
  vertexShader: string;
  fragmentShader: string;
}

export function getShieldShaderSpec(): ShieldShaderSpec {
  return {
    vertexShader: /* glsl */ `
      // Orbital Dodge shield vertex shader (proprietary pulse geometry)
      #include <common>
      uniform float uTime;
      uniform float uDanger;
      varying vec2 vUv;
      varying float vPulse;
      void main() {
        /* ripple distortion along normal */
        vUv = uv;
        vPulse = 0.5 + 0.5 * sin(uTime * 4.0 + position.y * 6.0);
        vec3 displaced = position + normal * (0.04 * uDanger * vPulse);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      // Orbital Dodge shield fragment shader
      #include <common>
      uniform float uTime;
      uniform float uDanger;
      varying vec2 vUv;
      varying float vPulse;
      void main() {
        float grid = abs(sin(vUv.x * 24.0 + uTime)) * abs(sin(vUv.y * 24.0));
        vec3 safeColor = vec3(0.12, 0.78, 0.95);
        vec3 dangerColor = vec3(0.98, 0.22, 0.34);
        vec3 color = mix(safeColor, dangerColor, clamp(uDanger, 0.0, 1.0));
        gl_FragColor = vec4(color * (0.65 + 0.35 * grid * vPulse), 0.78);
      }
    `,
  };
}

export function createShieldMaterial(): THREE.ShaderMaterial {
  const spec = getShieldShaderSpec();
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uDanger: { value: 0 },
    },
    vertexShader: spec.vertexShader,
    fragmentShader: spec.fragmentShader,
  });
}
