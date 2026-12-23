import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { sceneStore } from "./sceneStore";

export default function StudioLightRig() {
  const accentLightRef = useRef();
  const ambientLightRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const isDark = sceneStore.theme === "dark";
    const targetAmbient = isDark ? 0.42 : 0.65;
    const basePoint = isDark ? 28 : 18;
    const targetIntensity = basePoint + sceneStore.hoverTarget * 16;

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = sceneStore.reducedMotion
        ? targetAmbient
        : ambientLightRef.current.intensity +
          (targetAmbient - ambientLightRef.current.intensity) * (1 - Math.exp(-6 * dt));
    }

    if (accentLightRef.current) {
      if (sceneStore.reducedMotion) {
        accentLightRef.current.color.copy(sceneStore.targetAccentColor);
        accentLightRef.current.intensity = targetIntensity;
      } else {
        accentLightRef.current.color.lerp(sceneStore.targetAccentColor, 1 - Math.exp(-6 * dt));
        accentLightRef.current.intensity +=
          (targetIntensity - accentLightRef.current.intensity) * (1 - Math.exp(-6 * dt));
      }
    }
  });

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={0.65} color="#ffffff" />

      {/* Studio key light */}
      <directionalLight position={[5, 7, 5]} intensity={2.2} color="#fffcf7" />

      {/* Cool architectural fill */}
      <directionalLight position={[-6, 2, 3]} intensity={1.1} color="#e0e7ff" />

      {/* Reactive accent rim light synced to hovered UI cards/CTAs */}
      <pointLight
        ref={accentLightRef}
        position={[2.5, -1.5, 3.5]}
        intensity={18}
        distance={18}
        decay={2}
        color="#6366f1"
      />

      {/* Procedural HDR studio lightformers (no external network HDR needed) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffffff"
            scale={[10, 4, 1]}
            position={[0, 5, -3]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#818cf8"
            scale={[6, 6, 1]}
            position={[-6, 1, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#fb7185"
            scale={[6, 4, 1]}
            position={[6, -2, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.4}
            color="#34d399"
            scale={[4, 4, 1]}
            position={[0, -5, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
