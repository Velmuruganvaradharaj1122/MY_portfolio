import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { sceneStore, triggerPulse } from "./sceneStore";

const SATELLITE_CONFIGS = [
  { kind: "octahedron", radius: 2.35, speed: 0.42, phase: 0.0, yOffset: 0.85, scale: 0.34, tint: "#c7d2fe" },
  { kind: "torus", radius: 2.7, speed: -0.34, phase: 1.2, yOffset: -0.75, scale: 0.3, tint: "#fecdd3" },
  { kind: "icosahedron", radius: 2.15, speed: 0.5, phase: 2.4, yOffset: 0.25, scale: 0.26, tint: "#a7f3d0" },
  { kind: "dodecahedron", radius: 2.9, speed: 0.28, phase: 3.6, yOffset: 1.15, scale: 0.24, tint: "#a5b4fc" },
  { kind: "octahedron", radius: 2.5, speed: -0.46, phase: 4.7, yOffset: -1.05, scale: 0.22, tint: "#fda4af" },
  { kind: "torus", radius: 3.1, speed: 0.31, phase: 5.5, yOffset: 0.45, scale: 0.2, tint: "#6ee7b7" },
];

export default function GlassSatellites() {
  const groupRef = useRef();
  const meshRefs = useRef([]);
  const hoverScales = useRef(SATELLITE_CONFIGS.map(() => 1));
  const wideBlendRef = useRef(0);
  const mixerSetupRef = useRef(null);

  // StrictMode-safe weighted AnimationMixer clips
  useEffect(() => {
    const root = new THREE.Group();
    const mixer = new THREE.AnimationMixer(root);

    const tightClip = new THREE.AnimationClip("orbitTight", 1, [
      new THREE.VectorKeyframeTrack(".scale", [0, 1], [1, 1, 1, 1, 1, 1]),
    ]);
    tightClip.validate();

    const wideClip = new THREE.AnimationClip("orbitWide", 1, [
      new THREE.VectorKeyframeTrack(".scale", [0, 1], [1.22, 1.22, 1.22, 1.22, 1.22, 1.22]),
    ]);
    wideClip.validate();

    const pulseClip = new THREE.AnimationClip("satellitesAdditiveBreath", 3, [
      new THREE.VectorKeyframeTrack(
        ".scale",
        [0, 1.5, 3],
        [1, 1, 1, 1.04, 1.04, 1.04, 1, 1, 1],
        THREE.InterpolateSmooth
      ),
    ]);
    THREE.AnimationUtils.makeClipAdditive(pulseClip);
    pulseClip.optimize();
    pulseClip.validate();

    const tightAction = mixer.clipAction(tightClip);
    const wideAction = mixer.clipAction(wideClip);
    const pulseAction = mixer.clipAction(pulseClip);

    tightAction.setEffectiveWeight(1).play();
    wideAction.setEffectiveWeight(0).play();
    pulseAction.play();

    mixerSetupRef.current = { root, mixer, tightAction, wideAction, pulseAction };

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(root);
      mixerSetupRef.current = null;
    };
  }, []);

  useFrame((state, delta) => {
    const mixerSetup = mixerSetupRef.current;
    if (!mixerSetup) return;

    const dt = Math.min(delta, 0.05);
    const reduced = sceneStore.reducedMotion;
    const t = reduced ? 0 : state.clock.elapsedTime;
    const isCertificatesRoute = sceneStore.routePath.startsWith("/certificates");
    const scroll = isCertificatesRoute ? 0 : sceneStore.scrollProgress;

    const skillsFactor = isCertificatesRoute
      ? 0
      : Math.exp(-Math.pow((scroll - 0.5) / 0.18, 2));
    const targetWide =
      sceneStore.inspectMode && sceneStore.inspectMorphPreset === "kinetic"
        ? 1
        : Math.min(1, skillsFactor + sceneStore.hoverTarget * 0.25);

    wideBlendRef.current = reduced
      ? targetWide
      : THREE.MathUtils.damp(wideBlendRef.current, targetWide, 4.5, dt);

    mixerSetup.tightAction.setEffectiveWeight(1 - wideBlendRef.current);
    mixerSetup.wideAction.setEffectiveWeight(wideBlendRef.current);
    mixerSetup.pulseAction.paused = reduced;

    mixerSetup.mixer.update(reduced ? 0 : dt);

    if (groupRef.current) {
      groupRef.current.scale.copy(mixerSetup.root.scale);
    }

    const worldOffsetX = reduced ? 0 : sceneStore.pointerNDC.x * 0.35;
    const worldOffsetY = reduced ? 0 : sceneStore.pointerNDC.y * 0.35;

    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = SATELLITE_CONFIGS[idx];
      const angle = cfg.phase + t * cfg.speed + scroll * Math.PI * 1.5;
      const r = cfg.radius;

      const targetX = Math.cos(angle) * r + worldOffsetX;
      const targetY =
        cfg.yOffset + Math.sin(t * 0.7 + cfg.phase) * 0.28 + (scroll - 0.5) * 0.3 + worldOffsetY;
      const targetZ = Math.sin(angle) * r * 0.55;

      if (reduced) {
        mesh.position.set(targetX, targetY, targetZ);
        mesh.scale.setScalar(cfg.scale);
      } else {
        mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 4.5, dt);
        mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 4.5, dt);
        mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 4.5, dt);

        mesh.rotation.x += dt * (0.35 + idx * 0.06);
        mesh.rotation.y += dt * (0.45 - idx * 0.04);

        const targetScale = cfg.scale * hoverScales.current[idx];
        const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, dt);
        mesh.scale.setScalar(nextScale);
      }
    });
  });

  const renderGeometry = (kind) => {
    switch (kind) {
      case "torus":
        return <torusGeometry args={[0.85, 0.28, 20, 48]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[0.95, 0]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={[0.9, 0]} />;
      case "octahedron":
      default:
        return <octahedronGeometry args={[1, 0]} />;
    }
  };

  return (
    <group ref={groupRef}>
      {SATELLITE_CONFIGS.map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          scale={cfg.scale}
          onPointerOver={(e) => {
            e.stopPropagation();
            hoverScales.current[idx] = 1.32;
          }}
          onPointerOut={() => {
            hoverScales.current[idx] = 1;
          }}
          onClick={(e) => {
            e.stopPropagation();
            triggerPulse(e.point);
          }}
        >
          {renderGeometry(cfg.kind)}
          <meshPhysicalMaterial
            color={cfg.tint}
            transmission={0.78}
            thickness={0.7}
            ior={1.45}
            roughness={0.08}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.65}
            iridescenceIOR={1.3}
          />
        </mesh>
      ))}
    </group>
  );
}
