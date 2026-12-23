import * as THREE from "three";

const SIMPLEX_3D = /* glsl */ `
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`;

export function createSculptureMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uNoiseFreq: { value: 1.25 },
      uNoiseAmp: { value: 0.24 },
      uPointerWorld: { value: new THREE.Vector3(0, 0, 0) },
      uPointerStrength: { value: 0 },
      uPulseOrigin: { value: new THREE.Vector3(0, 0, 0) },
      uPulseProgress: { value: 0 },
      uPulseActive: { value: 0 },
      uAccentColor: { value: new THREE.Color("#6366f1") },
      uSecondaryColor: { value: new THREE.Color("#f43f5e") },
      uTertiaryColor: { value: new THREE.Color("#10b981") },
      uHover: { value: 0 },
      uDarkMode: { value: 0 },
    },
    vertexShader: /* glsl */ `
      #include <morphtarget_pars_vertex>

      uniform float uTime;
      uniform float uScroll;
      uniform float uNoiseFreq;
      uniform float uNoiseAmp;
      uniform vec3 uPointerWorld;
      uniform float uPointerStrength;
      uniform vec3 uPulseOrigin;
      uniform float uPulseProgress;
      uniform float uPulseActive;

      varying vec3 vViewNormal;
      varying vec3 vViewDir;
      varying vec3 vViewPos;
      varying vec2 vMorphMix;
      varying float vDisplacement;
      varying float vPulseRing;

      ${SIMPLEX_3D}

      float evalDisplacement(vec3 p, vec3 worldP, out float pulseMask) {
        float flow = snoise(p * uNoiseFreq + vec3(uTime * 0.24, uTime * 0.16, uScroll * 2.0));
        float detail = 0.28 * snoise(p * (uNoiseFreq * 1.85) - vec3(uTime * 0.3, 0.0, uTime * 0.18));
        float baseDisp = (flow + detail) * uNoiseAmp;

        // Cursor raycast magnetic ripple
        float ptrDist = length(worldP - uPointerWorld);
        float ptrFalloff = exp(-ptrDist * 1.45) * uPointerStrength;
        float ptrWave = sin(ptrDist * 7.0 - uTime * 4.5) * 0.045 + 0.095;
        float ptrDisp = ptrFalloff * ptrWave;

        // Click shockwave expanding ring
        float pulseDist = length(worldP - uPulseOrigin);
        float ringRadius = uPulseProgress * 3.6;
        float ring = exp(-pow((pulseDist - ringRadius) * 3.2, 2.0)) * (1.0 - uPulseProgress) * uPulseActive;
        pulseMask = ring;

        return baseDisp + ptrDisp + ring * 0.18;
      }

      vec3 orthogonal(vec3 v) {
        return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));
      }

      void main() {
        #include <morphinstance_vertex>
        #include <begin_vertex>
        #include <morphtarget_vertex>

        vec2 morphMix = vec2(0.0);
        #ifdef USE_MORPHTARGETS
          morphMix = vec2(morphTargetInfluences[0], morphTargetInfluences[1]);
        #endif
        vMorphMix = morphMix;

        vec3 morphedNormal = normalize(mix(normal, normalize(transformed), clamp(morphMix.x + morphMix.y, 0.0, 1.0)));

        vec3 worldBase = (modelMatrix * vec4(transformed, 1.0)).xyz;
        float pulseMask = 0.0;
        float disp = evalDisplacement(transformed, worldBase, pulseMask);
        vec3 displaced = transformed + morphedNormal * disp;

        // Recompute surface normal via finite differences for crisp studio lighting
        float eps = 0.025;
        vec3 t1 = orthogonal(morphedNormal);
        vec3 t2 = normalize(cross(morphedNormal, t1));
        vec3 p1 = transformed + t1 * eps;
        vec3 p2 = transformed + t2 * eps;
        float unusedMask = 0.0;
        vec3 d1 = p1 + morphedNormal * evalDisplacement(p1, (modelMatrix * vec4(p1, 1.0)).xyz, unusedMask);
        vec3 d2 = p2 + morphedNormal * evalDisplacement(p2, (modelMatrix * vec4(p2, 1.0)).xyz, unusedMask);
        vec3 computedNormal = normalize(cross(d1 - displaced, d2 - displaced));
        if (dot(computedNormal, morphedNormal) < 0.0) computedNormal = -computedNormal;

        vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
        vViewPos = mvPosition.xyz;
        vViewDir = -mvPosition.xyz;
        vViewNormal = normalize(normalMatrix * computedNormal);
        vDisplacement = disp;
        vPulseRing = pulseMask;

        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uScroll;
      uniform vec3 uAccentColor;
      uniform vec3 uSecondaryColor;
      uniform vec3 uTertiaryColor;
      uniform float uHover;
      uniform float uDarkMode;

      varying vec3 vViewNormal;
      varying vec3 vViewDir;
      varying vec3 vViewPos;
      varying vec2 vMorphMix;
      varying float vDisplacement;
      varying float vPulseRing;

      void main() {
        vec3 V = normalize(vViewDir);
        vec3 smoothN = normalize(vViewNormal);
        vec3 facetN = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
        if (dot(facetN, V) < 0.0) facetN = -facetN;
        vec3 N = normalize(mix(smoothN, facetN, clamp(vMorphMix.x * 0.72 + vMorphMix.y * 0.32, 0.0, 0.85)));

        // View-space Fresnel for iridescent glass/porcelain rim
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.6);

        // Studio 3-point lighting in view space
        vec3 keyDir = normalize(vec3(0.55, 0.78, 0.62));
        vec3 fillDir = normalize(vec3(-0.7, -0.25, 0.45));
        vec3 rimDir = normalize(vec3(-0.3, 0.7, -0.65));

        float keyDiff = max(dot(N, keyDir), 0.0);
        float fillDiff = max(dot(N, fillDir), 0.0);

        vec3 halfKey = normalize(keyDir + V);
        float specKey = pow(max(dot(N, halfKey), 0.0), 48.0 + vMorphMix.x * 32.0);

        vec3 halfRim = normalize(rimDir + V);
        float specRim = pow(max(dot(N, halfRim), 0.0), 18.0);

        // Architectural porcelain (light) to obsidian ceramic (dark) core
        vec3 lightBase = vec3(0.92, 0.93, 0.96);
        vec3 darkBase = vec3(0.11, 0.12, 0.18);
        vec3 baseCore = mix(lightBase, darkBase, uDarkMode);

        vec3 lightShadow = mix(vec3(0.82, 0.84, 0.92), uAccentColor * 0.55 + vec3(0.45), 0.35);
        vec3 darkShadow = mix(vec3(0.03, 0.04, 0.07), uAccentColor * 0.25, 0.35);
        vec3 shadowTint = mix(lightShadow, darkShadow, uDarkMode);
        vec3 surface = mix(shadowTint, baseCore, keyDiff * 0.75 + fillDiff * 0.25);

        // Thin-film iridescent blend shifted by morph form
        float iridPhase = fresnel * 3.14159 + vDisplacement * 4.5 + uScroll * 2.0 + uTime * 0.25 + vMorphMix.y * 1.4;
        vec3 irid = mix(uAccentColor, uSecondaryColor, 0.5 + 0.5 * sin(iridPhase));
        irid = mix(irid, uTertiaryColor, (0.28 + vMorphMix.y * 0.25) * (0.5 + 0.5 * cos(iridPhase * 1.4)));

        vec3 color = mix(surface, irid, clamp(fresnel * (0.78 + uHover * 0.2 + uDarkMode * 0.2), 0.0, 0.96));

        // Crisp studio highlights & click shockwave gleam
        color += vec3(1.0) * specKey * 0.65;
        color += irid * specRim * 0.42;
        color += mix(uAccentColor, vec3(1.0), 0.4) * vPulseRing * 0.85;

        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}
