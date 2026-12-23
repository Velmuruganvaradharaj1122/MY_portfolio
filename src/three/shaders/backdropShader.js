import * as THREE from "three";

const SIMPLEX_2D = /* glsl */ `
  vec3 permute2D(vec3 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

  float snoise2D(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute2D(permute2D(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
`;

export function createBackdropMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAccentPrimary: { value: new THREE.Color("#6366f1") },
      uAccentSecondary: { value: new THREE.Color("#f43f5e") },
      uAccentTertiary: { value: new THREE.Color("#10b981") },
      uHover: { value: 0 },
      uDarkMode: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uScroll;
      uniform vec2 uMouse;
      uniform vec3 uAccentPrimary;
      uniform vec3 uAccentSecondary;
      uniform vec3 uAccentTertiary;
      uniform float uHover;
      uniform float uDarkMode;

      varying vec2 vUv;

      ${SIMPLEX_2D}

      float fbm(vec2 p) {
        float value = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 3; i++) {
          value += amp * snoise2D(p);
          p = p * 2.02 + vec2(1.7, 9.2);
          amp *= 0.5;
        }
        return value;
      }

      void main() {
        vec2 centered = vUv - 0.5;
        vec2 mouseOffset = uMouse * 0.08;

        // Domain-warped editorial silk gradient
        vec2 q = vec2(
          fbm(vUv * 1.8 + vec2(uTime * 0.04, uScroll * 0.6) + mouseOffset),
          fbm(vUv * 1.8 + vec2(-uTime * 0.03, uScroll * 0.4) + vec2(5.2, 1.3))
        );
        float flow = fbm(vUv * 2.1 + q * 0.85 + vec2(0.0, uScroll * 0.9));
        float field = smoothstep(-0.45, 0.65, flow);

        // Soft cursor halo
        float cursorDist = length(centered - uMouse * 0.35);
        float cursorGlow = smoothstep(0.55, 0.0, cursorDist) * (0.18 + uHover * 0.14);

        // Chapter-driven color mix across Indigo, Rose, and Emerald
        float chapterMix = smoothstep(0.15, 0.85, uScroll);
        vec3 wash = mix(uAccentPrimary, uAccentSecondary, smoothstep(0.2, 0.8, field));
        wash = mix(wash, uAccentTertiary, chapterMix * 0.35 * smoothstep(0.3, 0.9, q.x + 0.5));

        float lightAlpha = clamp((field * 0.11 + cursorGlow * 0.14) * (1.0 - length(centered) * 0.35), 0.0, 0.24);
        float darkAlpha = clamp((field * 0.26 + cursorGlow * 0.22) * (1.0 - length(centered) * 0.25), 0.0, 0.42);
        vec3 finalColor = mix(wash, wash * 0.58, uDarkMode);
        float alpha = mix(lightAlpha, darkAlpha, uDarkMode);

        gl_FragColor = vec4(finalColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}
