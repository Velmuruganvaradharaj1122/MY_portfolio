import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { sceneStore, triggerPulse } from "./sceneStore";

/**
 * Distinct per-section 3D element showcase rendered inside the single shared Canvas:
 *  - about: Gyroscopic concentric precision rings + faceted core
 *  - skills: Kinetic helical orbital cluster (5 polyhedral nodes + torus spine)
 *  - projects: Sculpted TorusKnot monolith + floating crystalline accents
 *  - contact: Pulsing orbital beacon & signal wave rings
 *  - certificates: Laurel crystal seal + halo ring (for /certificates route)
 */
export default function Section3DElements() {
  const { viewport } = useThree();

  const aboutGroupRef = useRef();
  const skillsGroupRef = useRef();
  const projectsGroupRef = useRef();
  const contactGroupRef = useRef();
  const certsGroupRef = useRef();
  const mixerStateRef = useRef(null);

  const weightRefs = useRef({
    about: 0,
    skills: 0,
    projects: 0,
    contact: 0,
    certificates: 0,
  });

  // StrictMode-safe shared material instances (created and disposed inside useEffect)
  const [materials, setMaterials] = useState(null);

  useEffect(() => {
    const mats = {
      indigoGlass: new THREE.MeshPhysicalMaterial({
        color: "#818cf8",
        roughness: 0.14,
        metalness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 0.85,
        iridescenceIOR: 1.35,
      }),
      roseMetal: new THREE.MeshPhysicalMaterial({
        color: "#fb7185",
        roughness: 0.2,
        metalness: 0.65,
        clearcoat: 0.8,
        iridescence: 0.6,
      }),
      emeraldCrystal: new THREE.MeshPhysicalMaterial({
        color: "#34d399",
        roughness: 0.12,
        metalness: 0.25,
        clearcoat: 1,
        iridescence: 0.9,
        iridescenceIOR: 1.4,
      }),
      pearlCeramic: new THREE.MeshPhysicalMaterial({
        color: "#eef2ff",
        roughness: 0.18,
        metalness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        iridescence: 0.5,
      }),
    };
    setMaterials(mats);

    return () => {
      Object.values(mats).forEach((mat) => mat.dispose());
    };
  }, []);

  // StrictMode-safe AnimationMixer lifecycle inside useEffect
  useEffect(() => {
    const root = new THREE.Group();
    const aboutNode = new THREE.Object3D();
    aboutNode.name = "aboutRig";
    const skillsNode = new THREE.Object3D();
    skillsNode.name = "skillsRig";
    const projectsNode = new THREE.Object3D();
    projectsNode.name = "projectsRig";
    const contactNode = new THREE.Object3D();
    contactNode.name = "contactRig";
    const certsNode = new THREE.Object3D();
    certsNode.name = "certsRig";

    root.add(aboutNode, skillsNode, projectsNode, contactNode, certsNode);

    const mixer = new THREE.AnimationMixer(root);

    const motionClip = new THREE.AnimationClip("sectionMotion", 6, [
      new THREE.NumberKeyframeTrack("aboutRig.rotation[y]", [0, 6], [0, Math.PI * 2]),
      new THREE.NumberKeyframeTrack(
        "aboutRig.rotation[x]",
        [0, 3, 6],
        [0.2, -0.2, 0.2],
        THREE.InterpolateSmooth
      ),
      new THREE.NumberKeyframeTrack("skillsRig.rotation[z]", [0, 6], [0, Math.PI * 2]),
      new THREE.NumberKeyframeTrack(
        "skillsRig.position[y]",
        [0, 3, 6],
        [-0.12, 0.14, -0.12],
        THREE.InterpolateSmooth
      ),
      new THREE.NumberKeyframeTrack("projectsRig.rotation[y]", [0, 6], [0, -Math.PI * 2]),
      new THREE.NumberKeyframeTrack(
        "projectsRig.rotation[x]",
        [0, 3, 6],
        [-0.25, 0.25, -0.25],
        THREE.InterpolateSmooth
      ),
      new THREE.NumberKeyframeTrack("contactRig.rotation[y]", [0, 6], [0, Math.PI * 2]),
      new THREE.NumberKeyframeTrack("certsRig.rotation[y]", [0, 6], [0, Math.PI * 2]),
    ]);
    motionClip.optimize();
    motionClip.validate();

    // Additive breathing clip across all 5 section rigs
    const breathClip = new THREE.AnimationClip("sectionBreath", 3.4, [
      new THREE.VectorKeyframeTrack(
        "aboutRig.scale",
        [0, 1.7, 3.4],
        [1, 1, 1, 1.05, 1.05, 1.05, 1, 1, 1],
        THREE.InterpolateSmooth
      ),
      new THREE.VectorKeyframeTrack(
        "skillsRig.scale",
        [0, 1.7, 3.4],
        [1, 1, 1, 1.06, 1.06, 1.06, 1, 1, 1],
        THREE.InterpolateSmooth
      ),
      new THREE.VectorKeyframeTrack(
        "projectsRig.scale",
        [0, 1.7, 3.4],
        [1, 1, 1, 1.04, 1.04, 1.04, 1, 1, 1],
        THREE.InterpolateSmooth
      ),
      new THREE.VectorKeyframeTrack(
        "contactRig.scale",
        [0, 1.7, 3.4],
        [1, 1, 1, 1.07, 1.07, 1.07, 1, 1, 1],
        THREE.InterpolateSmooth
      ),
      new THREE.VectorKeyframeTrack(
        "certsRig.scale",
        [0, 1.7, 3.4],
        [1, 1, 1, 1.04, 1.04, 1.04, 1, 1, 1],
        THREE.InterpolateSmooth
      ),
    ]);
    THREE.AnimationUtils.makeClipAdditive(breathClip);
    breathClip.optimize();
    breathClip.validate();

    const motionAction = mixer.clipAction(motionClip);
    const breathAction = mixer.clipAction(breathClip);
    motionAction.play();
    breathAction.play();

    mixerStateRef.current = {
      root,
      mixer,
      motionAction,
      breathAction,
      nodes: {
        about: aboutNode,
        skills: skillsNode,
        projects: projectsNode,
        contact: contactNode,
        certificates: certsNode,
      },
    };

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(root);
      mixerStateRef.current = null;
    };
  }, []);

  useFrame((_, delta) => {
    const mixerSetup = mixerStateRef.current;
    if (!mixerSetup || !materials) return;

    const dt = Math.min(delta, 0.05);
    const reduced = sceneStore.reducedMotion;
    const isCerts = sceneStore.routePath.startsWith("/certificates");
    const scroll = sceneStore.scrollProgress;
    const isDark = sceneStore.theme === "dark";

    materials.pearlCeramic.color.set(isDark ? "#24273a" : "#eef2ff");

    mixerSetup.breathAction.paused = reduced;
    mixerSetup.mixer.update(reduced ? 0 : dt);

    let targetAbout = 0;
    let targetSkills = 0;
    let targetProjects = 0;
    let targetContact = 0;
    let targetCerts = 0;

    if (sceneStore.inspectMode) {
      targetAbout = sceneStore.inspectTarget === "about" ? 1 : 0;
      targetSkills = sceneStore.inspectTarget === "skills" ? 1 : 0;
      targetProjects = sceneStore.inspectTarget === "projects" ? 1 : 0;
      targetContact = sceneStore.inspectTarget === "contact" ? 1 : 0;
      targetCerts = sceneStore.inspectTarget === "certificates" ? 1 : 0;
    } else if (isCerts) {
      targetCerts = 1;
    } else {
      targetAbout = Math.exp(-Math.pow((scroll - 0.25) / 0.13, 2));
      targetSkills = Math.exp(-Math.pow((scroll - 0.5) / 0.13, 2));
      targetProjects = Math.exp(-Math.pow((scroll - 0.75) / 0.13, 2));
      targetContact = Math.exp(-Math.pow((scroll - 0.98) / 0.13, 2));
    }

    const responsive = viewport.width < 6 ? 0.65 : 0.95;
    const ptrX = reduced ? 0 : sceneStore.pointerNDC.x * 0.25;
    const ptrY = reduced ? 0 : sceneStore.pointerNDC.y * 0.2;

    const entries = [
      {
        key: "about",
        target: targetAbout,
        ref: aboutGroupRef.current,
        node: mixerSetup.nodes.about,
        pos: [viewport.width * 0.22, 0.15, -0.35],
      },
      {
        key: "skills",
        target: targetSkills,
        ref: skillsGroupRef.current,
        node: mixerSetup.nodes.skills,
        pos: [-viewport.width * 0.23, 0.1, -0.35],
      },
      {
        key: "projects",
        target: targetProjects,
        ref: projectsGroupRef.current,
        node: mixerSetup.nodes.projects,
        pos: [-viewport.width * 0.22, 0.15, -0.3],
      },
      {
        key: "contact",
        target: targetContact,
        ref: contactGroupRef.current,
        node: mixerSetup.nodes.contact,
        pos: [viewport.width * 0.22, -0.05, -0.3],
      },
      {
        key: "certificates",
        target: targetCerts,
        ref: certsGroupRef.current,
        node: mixerSetup.nodes.certificates,
        pos: [viewport.width * 0.22, 0.1, -0.35],
      },
    ];

    entries.forEach(({ key, target, ref, node, pos }) => {
      if (!ref) return;
      const w = reduced
        ? target
        : THREE.MathUtils.damp(weightRefs.current[key], target, 5.5, dt);
      weightRefs.current[key] = w;

      const visible = w > 0.02;
      ref.visible = visible;
      if (!visible) return;

      const isInspectingThis = sceneStore.inspectMode && sceneStore.inspectTarget === key;
      const tx = isInspectingThis ? 0 : pos[0] + ptrX;
      const ty = isInspectingThis ? 0 : pos[1] + node.position.y + ptrY;
      const tz = isInspectingThis ? 0.3 : pos[2];

      ref.position.set(tx, ty, tz);
      ref.rotation.set(
        node.rotation.x + ptrY * 0.6,
        node.rotation.y + ptrX * 0.7,
        node.rotation.z
      );
      ref.scale.setScalar(w * responsive * node.scale.x * (isInspectingThis ? 1.25 : 1.0));
    });
  });

  const skillsNodes = useMemo(
    () =>
      [0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return [Math.cos(a) * 1.1, Math.sin(i * 1.2) * 0.45, Math.sin(a) * 1.1];
      }),
    []
  );

  if (!materials) return null;

  return (
    <group>
      {/* 1. ABOUT: Precision Gyroscopic Rings + Faceted Core */}
      <group
        ref={aboutGroupRef}
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          triggerPulse(e.point);
        }}
      >
        <mesh material={materials.indigoGlass} rotation={[0.4, 0.2, 0]}>
          <torusGeometry args={[1.15, 0.075, 24, 72]} />
        </mesh>
        <mesh material={materials.roseMetal} rotation={[-0.6, 0.5, 0.4]}>
          <torusGeometry args={[0.88, 0.055, 20, 64]} />
        </mesh>
        <mesh material={materials.emeraldCrystal} rotation={[0.9, -0.4, 0.2]}>
          <torusGeometry args={[0.62, 0.045, 20, 56]} />
        </mesh>
        <mesh material={materials.pearlCeramic}>
          <octahedronGeometry args={[0.38, 0]} />
        </mesh>
      </group>

      {/* 2. SKILLS: Kinetic Polyhedral Orbital Lattice */}
      <group
        ref={skillsGroupRef}
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          triggerPulse(e.point);
        }}
      >
        <mesh material={materials.pearlCeramic} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.1, 0.035, 16, 64]} />
        </mesh>
        <mesh material={materials.indigoGlass}>
          <icosahedronGeometry args={[0.42, 0]} />
        </mesh>
        {skillsNodes.map((pos, idx) => (
          <mesh
            key={idx}
            position={pos}
            material={
              idx % 3 === 0
                ? materials.indigoGlass
                : idx % 3 === 1
                ? materials.roseMetal
                : materials.emeraldCrystal
            }
          >
            <dodecahedronGeometry args={[0.24, 0]} />
          </mesh>
        ))}
      </group>

      {/* 3. PROJECTS: Sculpted TorusKnot Monolith + Floating Satellites */}
      <group
        ref={projectsGroupRef}
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          triggerPulse(e.point);
        }}
      >
        <mesh material={materials.indigoGlass}>
          <torusKnotGeometry args={[0.72, 0.22, 128, 24]} />
        </mesh>
        <mesh material={materials.roseMetal} position={[1.1, 0.55, 0.2]}>
          <octahedronGeometry args={[0.22, 0]} />
        </mesh>
        <mesh material={materials.emeraldCrystal} position={[-1.05, -0.5, 0.25]}>
          <icosahedronGeometry args={[0.2, 0]} />
        </mesh>
      </group>

      {/* 4. CONTACT: Signal Beacon & Concentric Wave Rings */}
      <group
        ref={contactGroupRef}
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          triggerPulse(e.point);
        }}
      >
        <mesh material={materials.emeraldCrystal}>
          <icosahedronGeometry args={[0.45, 1]} />
        </mesh>
        <mesh material={materials.indigoGlass} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[0.88, 0.045, 20, 64]} />
        </mesh>
        <mesh material={materials.roseMetal} rotation={[Math.PI / 2.3, -0.25, 0.3]}>
          <torusGeometry args={[1.22, 0.035, 20, 64]} />
        </mesh>
      </group>

      {/* 5. CERTIFICATES: Laurel Crystal Seal */}
      <group
        ref={certsGroupRef}
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          triggerPulse(e.point);
        }}
      >
        <mesh material={materials.indigoGlass}>
          <octahedronGeometry args={[0.78, 0]} />
        </mesh>
        <mesh material={materials.emeraldCrystal} rotation={[0.45, 0.35, 0]}>
          <torusGeometry args={[1.15, 0.05, 20, 64]} />
        </mesh>
      </group>
    </group>
  );
}
