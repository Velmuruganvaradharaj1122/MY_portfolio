import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import StudioLightRig from "./StudioLightRig";
import GlassSatellites from "./GlassSatellites";
import HeroCardRig from "./HeroCardRig";
import Section3DElements from "./Section3DElements";
import { createMorphSculptureGeometry } from "./morphGeometry";
import { createBackdropMaterial } from "./shaders/backdropShader";
import { createSculptureMaterial } from "./shaders/sculptureShader";
import {
  registerInvalidate,
  sceneStore,
  triggerPulse,
  useInspectMode,
  useReducedMotion,
} from "./sceneStore";

const SCULPTURE_BASE_RADIUS = 1.38;

// Keyframes across the 5 scroll chapters: Home (0), About (0.25), Skills (0.5), Projects (0.75), Contact (1)
const CHAPTER_POSES = [
  { x: 0.02, y: -0.04, z: -0.25, scale: 1.02, freq: 1.15, amp: 0.18, crystal: 0.0, kinetic: 0.0 },
  { x: -0.26, y: 0.06, z: -0.8, scale: 0.96, freq: 0.95, amp: 0.15, crystal: 0.85, kinetic: 0.0 },
  { x: 0.0, y: 0.0, z: -1.05, scale: 1.12, freq: 1.45, amp: 0.2, crystal: 0.05, kinetic: 0.92 },
  { x: 0.24, y: -0.05, z: -0.75, scale: 1.0, freq: 1.25, amp: 0.17, crystal: 0.78, kinetic: 0.15 },
  { x: -0.22, y: -0.08, z: -0.65, scale: 0.92, freq: 0.85, amp: 0.13, crystal: 0.1, kinetic: 0.0 },
];

function sampleChapterPose(progress) {
  const scaled = Math.min(4, Math.max(0, progress * 4));
  const i0 = Math.floor(scaled);
  const i1 = Math.min(4, i0 + 1);
  const alpha = scaled - i0;
  const smooth = alpha * alpha * (3 - 2 * alpha);

  const a = CHAPTER_POSES[i0];
  const b = CHAPTER_POSES[i1];
  return {
    x: THREE.MathUtils.lerp(a.x, b.x, smooth),
    y: THREE.MathUtils.lerp(a.y, b.y, smooth),
    z: THREE.MathUtils.lerp(a.z, b.z, smooth),
    scale: THREE.MathUtils.lerp(a.scale, b.scale, smooth),
    freq: THREE.MathUtils.lerp(a.freq, b.freq, smooth),
    amp: THREE.MathUtils.lerp(a.amp, b.amp, smooth),
    crystal: THREE.MathUtils.lerp(a.crystal, b.crystal, smooth),
    kinetic: THREE.MathUtils.lerp(a.kinetic, b.kinetic, smooth),
  };
}

export default function PortfolioScene() {
  const [inspectMode] = useInspectMode();
  const reducedMotion = useReducedMotion();
  const { viewport, camera, size, invalidate } = useThree();

  const sculptureGroupRef = useRef();
  const animGroupRef = useRef();
  const sculptureMeshRef = useRef();
  const backdropRef = useRef();
  const mixerStateRef = useRef(null);

  const smoothedScroll = useRef(0);
  const smoothedHover = useRef(0);
  const smoothedDark = useRef(sceneStore.theme === "dark" ? 1 : 0);
  const pointerHitStrength = useRef(0);
  const crystalWeight = useRef(0);
  const kineticWeight = useRef(0);

  // Pre-allocated math objects (zero allocations inside useFrame or pointer handlers)
  const smoothedPointer = useMemo(() => new THREE.Vector2(0, 0), []);
  const clickNDC = useMemo(() => new THREE.Vector2(0, 0), []);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const sculptureSphere = useMemo(() => new THREE.Sphere(new THREE.Vector3(), SCULPTURE_BASE_RADIUS), []);
  const hitVec = useMemo(() => new THREE.Vector3(), []);

  const sculptureGeometry = useMemo(() => createMorphSculptureGeometry(), []);
  const backdropMat = useMemo(() => createBackdropMaterial(), []);
  const sculptureMat = useMemo(() => createSculptureMaterial(), []);

  useEffect(() => {
    return registerInvalidate(invalidate);
  }, [invalidate]);

  useEffect(() => {
    const animRoot = animGroupRef.current;
    const mesh = sculptureMeshRef.current;
    if (!animRoot || !mesh) return undefined;

    mesh.updateMorphTargets();

    const mixer = new THREE.AnimationMixer(animRoot);

    // 1. Page-load intro reveal (LoopOnce)
    const introScale = new THREE.VectorKeyframeTrack(
      ".scale",
      [0, 0.75, 1.4],
      [0.24, 0.24, 0.24, 1.07, 1.07, 1.07, 1, 1, 1],
      THREE.InterpolateSmooth
    );
    const introSpin = new THREE.NumberKeyframeTrack(
      ".rotation[y]",
      [0, 1.4],
      [-Math.PI, 0],
      THREE.InterpolateSmooth
    );
    const introClip = new THREE.AnimationClip("introReveal", 1.4, [introScale, introSpin]);
    introClip.optimize();
    introClip.validate();

    // 2. Idle base pose
    const idleScale = new THREE.VectorKeyframeTrack(".scale", [0, 1], [1, 1, 1, 1, 1, 1]);
    const idleClip = new THREE.AnimationClip("idleBase", 1, [idleScale]);
    idleClip.validate();

    // 3. Additive breathing clip layered on top of base/morph poses
    const breathScale = new THREE.VectorKeyframeTrack(
      ".scale",
      [0, 1.6, 3.2],
      [1, 1, 1, 1.045, 1.045, 1.045, 1, 1, 1],
      THREE.InterpolateSmooth
    );
    const breathFloat = new THREE.NumberKeyframeTrack(
      ".position[y]",
      [0, 1.6, 3.2],
      [0, 0.06, 0],
      THREE.InterpolateSmooth
    );
    const breathClip = new THREE.AnimationClip("additiveBreath", 3.2, [breathScale, breathFloat]);
    THREE.AnimationUtils.makeClipAdditive(breathClip);
    breathClip.optimize();
    breathClip.validate();

    // 4. Morph target pose clips driven by weighted blending
    const crystalClip = new THREE.AnimationClip("morphCrystal", 1, [
      new THREE.NumberKeyframeTrack("SculptureMesh.morphTargetInfluences[crystal]", [0, 1], [1, 1]),
    ]);
    crystalClip.validate();

    const kineticClip = new THREE.AnimationClip("morphKinetic", 1, [
      new THREE.NumberKeyframeTrack("SculptureMesh.morphTargetInfluences[kinetic]", [0, 1], [1, 1]),
    ]);
    kineticClip.validate();

    const introAction = mixer.clipAction(introClip);
    introAction.setLoop(THREE.LoopOnce, 1);
    introAction.clampWhenFinished = true;

    const idleAction = mixer.clipAction(idleClip);
    const breathAction = mixer.clipAction(breathClip);
    const crystalAction = mixer.clipAction(crystalClip);
    const kineticAction = mixer.clipAction(kineticClip);

    crystalAction.setEffectiveWeight(0);
    kineticAction.setEffectiveWeight(0);
    crystalAction.play();
    kineticAction.play();
    breathAction.play();

    const onFinished = (event) => {
      if (event.action === introAction) {
        idleAction.reset().play();
        introAction.crossFadeTo(idleAction, 0.5, false);
      }
    };
    mixer.addEventListener("finished", onFinished);

    if (sceneStore.reducedMotion) {
      breathAction.paused = true;
      idleAction.play();
    } else {
      introAction.play();
    }

    mixerStateRef.current = {
      mixer,
      crystalAction,
      kineticAction,
      introAction,
      idleAction,
      breathAction,
    };

    return () => {
      mixer.removeEventListener("finished", onFinished);
      mixer.stopAllAction();
      mixer.uncacheRoot(animRoot);
      mixerStateRef.current = null;
    };
  }, [sculptureGeometry]);

  // Sync runtime transitions into/out of reduced-motion mode
  useEffect(() => {
    const state = mixerStateRef.current;
    if (!state) return;
    if (reducedMotion) {
      state.introAction.stop();
      state.idleAction.reset().play();
      state.breathAction.paused = true;
      invalidate();
    } else {
      state.breathAction.paused = false;
    }
  }, [reducedMotion, invalidate]);

  // Click shockwave tested against the pre-allocated bounding sphere (no mesh raycast)
  useEffect(() => {
    const handlePointerDown = (event) => {
      if (sceneStore.inspectMode || sceneStore.reducedMotion || !sculptureGroupRef.current) return;
      if (event.target?.closest?.("button, a, input, textarea")) return;
      clickNDC.set(
        (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1,
        -(event.clientY / Math.max(1, window.innerHeight)) * 2 + 1
      );
      sculptureSphere.center.copy(sculptureGroupRef.current.position);
      sculptureSphere.radius = SCULPTURE_BASE_RADIUS * sculptureGroupRef.current.scale.x;
      raycaster.setFromCamera(clickNDC, camera);
      const hit = raycaster.ray.intersectSphere(sculptureSphere, hitVec);
      triggerPulse(hit || undefined);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [camera, clickNDC, hitVec, raycaster, sculptureSphere]);

  useEffect(() => {
    return () => {
      sculptureGeometry.dispose();
      backdropMat.dispose();
      sculptureMat.dispose();
    };
  }, [sculptureGeometry, backdropMat, sculptureMat]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const reduced = sceneStore.reducedMotion;
    const elapsed = reduced ? 0 : state.clock.elapsedTime;
    const isCertificatesRoute = sceneStore.routePath.startsWith("/certificates");
    const targetScroll = isCertificatesRoute ? 0 : sceneStore.scrollProgress;
    const targetDark = sceneStore.theme === "dark" ? 1 : 0;

    if (reduced) {
      smoothedScroll.current = targetScroll;
      smoothedHover.current = sceneStore.hoverTarget;
      smoothedDark.current = targetDark;
      smoothedPointer.set(0, 0);
    } else {
      smoothedScroll.current = THREE.MathUtils.damp(smoothedScroll.current, targetScroll, 5, dt);
      smoothedHover.current = THREE.MathUtils.damp(
        smoothedHover.current,
        sceneStore.hoverTarget,
        6,
        dt
      );
      smoothedDark.current = THREE.MathUtils.damp(smoothedDark.current, targetDark, 5, dt);
      smoothedPointer.x = THREE.MathUtils.damp(smoothedPointer.x, sceneStore.pointerNDC.x, 6, dt);
      smoothedPointer.y = THREE.MathUtils.damp(smoothedPointer.y, sceneStore.pointerNDC.y, 6, dt);
    }

    // Update backdrop shader uniforms
    backdropMat.uniforms.uTime.value = elapsed;
    backdropMat.uniforms.uScroll.value = smoothedScroll.current;
    backdropMat.uniforms.uMouse.value.copy(smoothedPointer);
    if (reduced) {
      backdropMat.uniforms.uAccentPrimary.value.copy(sceneStore.targetAccentColor);
    } else {
      backdropMat.uniforms.uAccentPrimary.value.lerp(
        sceneStore.targetAccentColor,
        1 - Math.exp(-5 * dt)
      );
    }
    backdropMat.uniforms.uHover.value = smoothedHover.current;
    backdropMat.uniforms.uDarkMode.value = smoothedDark.current;

    // Keep backdrop filling camera frustum
    if (backdropRef.current) {
      backdropRef.current.position.set(0, 0, -4.5);
      const dist = camera.position.z - backdropRef.current.position.z;
      const fovRad = (camera.fov * Math.PI) / 180;
      const height = 2 * Math.tan(fovRad / 2) * dist * 1.15;
      const width = height * (size.width / Math.max(1, size.height));
      backdropRef.current.scale.set(width, height, 1);
    }

    // Update click shockwave progress (frozen under reduced motion)
    if (reduced) {
      sceneStore.pulseActive = false;
      sculptureMat.uniforms.uPulseActive.value = 0;
      sculptureMat.uniforms.uPulseProgress.value = 0;
    } else if (sceneStore.pulseActive) {
      sceneStore.pulseElapsed += dt;
      const progress = sceneStore.pulseElapsed / 1.25;
      if (progress >= 1) {
        sceneStore.pulseActive = false;
        sculptureMat.uniforms.uPulseActive.value = 0;
        sculptureMat.uniforms.uPulseProgress.value = 0;
      } else {
        sculptureMat.uniforms.uPulseActive.value = 1;
        sculptureMat.uniforms.uPulseProgress.value = progress;
        sculptureMat.uniforms.uPulseOrigin.value.copy(sceneStore.pulseOrigin);
      }
    }

    // Sample scroll chapter pose
    const pose = sampleChapterPose(smoothedScroll.current);
    const responsiveScale = viewport.width < 6 ? 0.72 : 1.0;

    // Resolve morph target weights (Inspect 3D preset override vs scroll/hover)
    let targetCrystal = pose.crystal;
    let targetKinetic = pose.kinetic;
    if (inspectMode && sceneStore.inspectMorphPreset !== "auto") {
      if (sceneStore.inspectMorphPreset === "organic") {
        targetCrystal = 0;
        targetKinetic = 0;
      } else if (sceneStore.inspectMorphPreset === "crystal") {
        targetCrystal = 1;
        targetKinetic = 0;
      } else if (sceneStore.inspectMorphPreset === "kinetic") {
        targetCrystal = 0;
        targetKinetic = 1;
      }
    } else if (!isCertificatesRoute) {
      targetCrystal = Math.min(1, targetCrystal + smoothedHover.current * 0.14);
    }

    if (reduced) {
      crystalWeight.current = targetCrystal;
      kineticWeight.current = targetKinetic;
    } else {
      crystalWeight.current = THREE.MathUtils.damp(crystalWeight.current, targetCrystal, 5, dt);
      kineticWeight.current = THREE.MathUtils.damp(kineticWeight.current, targetKinetic, 5, dt);
    }

    // Advance AnimationMixer first
    if (mixerStateRef.current) {
      mixerStateRef.current.crystalAction.setEffectiveWeight(crystalWeight.current);
      mixerStateRef.current.kineticAction.setEffectiveWeight(kineticWeight.current);
      mixerStateRef.current.breathAction.paused = reduced;
      mixerStateRef.current.mixer.update(reduced ? 0 : dt);
    }

    if (sculptureGroupRef.current) {
      const isInspecting = sceneStore.inspectMode;
      const inspectingOtherSection = isInspecting && sceneStore.inspectTarget !== "home";
      sculptureGroupRef.current.visible = !inspectingOtherSection;

      const targetX = isInspecting ? 0 : pose.x * viewport.width * 0.68;
      const targetY = isInspecting ? 0 : pose.y * viewport.height * 0.55;
      const targetZ = isInspecting ? 0 : pose.z;
      const targetScale = pose.scale * responsiveScale;

      if (reduced) {
        sculptureGroupRef.current.position.set(targetX, targetY, targetZ);
        sculptureGroupRef.current.scale.setScalar(targetScale);
        if (!inspectMode) {
          sculptureGroupRef.current.rotation.set(0, smoothedScroll.current * Math.PI * 1.2, 0);
        }
      } else {
        sculptureGroupRef.current.position.x = THREE.MathUtils.damp(
          sculptureGroupRef.current.position.x,
          targetX,
          4.5,
          dt
        );
        sculptureGroupRef.current.position.y = THREE.MathUtils.damp(
          sculptureGroupRef.current.position.y,
          targetY,
          4.5,
          dt
        );
        sculptureGroupRef.current.position.z = THREE.MathUtils.damp(
          sculptureGroupRef.current.position.z,
          targetZ,
          4.5,
          dt
        );

        const nextScale = THREE.MathUtils.damp(
          sculptureGroupRef.current.scale.x,
          targetScale,
          4.5,
          dt
        );
        sculptureGroupRef.current.scale.setScalar(nextScale);

        if (!inspectMode) {
          sculptureGroupRef.current.rotation.y =
            smoothedScroll.current * Math.PI * 1.2 +
            elapsed * 0.14 +
            smoothedPointer.x * 0.25;
          sculptureGroupRef.current.rotation.x =
            Math.sin(elapsed * 0.22) * 0.15 - smoothedPointer.y * 0.2;
        }
      }
    }

    // Gentle camera parallax & smooth return after Inspect 3D exits
    if (!inspectMode) {
      const camTargetX = reduced ? 0 : smoothedPointer.x * 0.35;
      const camTargetY = reduced ? 0 : smoothedPointer.y * 0.22;
      if (reduced) {
        camera.position.set(0, 0, 7);
      } else {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 3.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 3.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, 7, 3.5, dt);
      }
      camera.lookAt(0, 0, 0);
    }

    // Ray-sphere intersection against sculpture's world position + scaled base radius
    if (!reduced && sceneStore.pointerActive && sculptureGroupRef.current) {
      sculptureSphere.center.copy(sculptureGroupRef.current.position);
      sculptureSphere.radius = SCULPTURE_BASE_RADIUS * sculptureGroupRef.current.scale.x;
      raycaster.setFromCamera(sceneStore.pointerNDC, camera);
      const hit = raycaster.ray.intersectSphere(sculptureSphere, hitVec);
      if (hit !== null) {
        sceneStore.pointerWorld.copy(hit);
        pointerHitStrength.current = THREE.MathUtils.damp(pointerHitStrength.current, 1.0, 8, dt);
      } else {
        pointerHitStrength.current = THREE.MathUtils.damp(pointerHitStrength.current, 0.0, 5, dt);
      }
    } else {
      pointerHitStrength.current = reduced
        ? 0
        : THREE.MathUtils.damp(pointerHitStrength.current, 0.0, 6, dt);
    }

    // Update sculpture GLSL uniforms
    sculptureMat.uniforms.uTime.value = elapsed;
    sculptureMat.uniforms.uScroll.value = smoothedScroll.current;
    sculptureMat.uniforms.uNoiseFreq.value = reduced
      ? pose.freq
      : THREE.MathUtils.damp(sculptureMat.uniforms.uNoiseFreq.value, pose.freq, 4.5, dt);
    sculptureMat.uniforms.uNoiseAmp.value = reduced
      ? 0.08
      : THREE.MathUtils.damp(sculptureMat.uniforms.uNoiseAmp.value, pose.amp, 4.5, dt);
    sculptureMat.uniforms.uPointerWorld.value.lerp(
      sceneStore.pointerWorld,
      reduced ? 1 : 1 - Math.exp(-10 * dt)
    );
    sculptureMat.uniforms.uPointerStrength.value = pointerHitStrength.current;
    if (reduced) {
      sculptureMat.uniforms.uAccentColor.value.copy(sceneStore.targetAccentColor);
    } else {
      sculptureMat.uniforms.uAccentColor.value.lerp(
        sceneStore.targetAccentColor,
        1 - Math.exp(-5 * dt)
      );
    }
    sculptureMat.uniforms.uHover.value = smoothedHover.current;
    sculptureMat.uniforms.uDarkMode.value = smoothedDark.current;
  });

  return (
    <>
      <StudioLightRig />
      <HeroCardRig />
      <Section3DElements />

      {/* Full-viewport flowing GLSL backdrop */}
      <mesh ref={backdropRef} material={backdropMat} renderOrder={-1} frustumCulled={false}>
        <planeGeometry args={[1, 1, 1, 1]} />
      </mesh>

      {/* Scroll-choreographed morphing centerpiece + glass satellites */}
      <group ref={sculptureGroupRef}>
        <group ref={animGroupRef}>
          <mesh
            ref={sculptureMeshRef}
            name="SculptureMesh"
            geometry={sculptureGeometry}
            material={sculptureMat}
          />
        </group>

        <GlassSatellites />
      </group>

      {inspectMode && (
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.07}
          enablePan={false}
          minDistance={3.5}
          maxDistance={10.5}
        />
      )}
    </>
  );
}
