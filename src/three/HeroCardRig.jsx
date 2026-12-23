import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { sceneStore } from "./sceneStore";

const CARD_PROFILES = [
  { name: "card0", ampX: 3, ampY: 11, rotDeg: 1.6, period: 3.8 },
  { name: "card1", ampX: 4, ampY: 10, rotDeg: -1.8, period: 4.4 },
  { name: "card2", ampX: 9, ampY: 6, rotDeg: 1.4, period: 4.8 },
  { name: "card3", ampX: 4, ampY: 8, rotDeg: -1.5, period: 3.4 },
];

export default function HeroCardRig() {
  const hoverWeightsRef = useRef([0, 0, 0, 0]);
  const smoothedPointer = useMemo(() => new THREE.Vector2(0, 0), []);
  const rigRef = useRef(null);

  // StrictMode-safe AnimationMixer lifecycle inside useEffect
  useEffect(() => {
    const root = new THREE.Group();
    const nodes = CARD_PROFILES.map((cfg) => {
      const node = new THREE.Object3D();
      node.name = cfg.name;
      root.add(node);
      return node;
    });

    const mixer = new THREE.AnimationMixer(root);

    const idleActions = CARD_PROFILES.map((cfg, idx) => {
      const p = cfg.period;
      const half = p * 0.5;
      const sign = idx % 2 === 0 ? 1 : -1;
      const posTrack = new THREE.VectorKeyframeTrack(
        `${cfg.name}.position`,
        [0, p * 0.25, half, p * 0.75, p],
        [
          0, 0, 0,
          cfg.ampX * sign, -cfg.ampY, 0,
          0, -cfg.ampY * 0.4, 0,
          -cfg.ampX * sign, cfg.ampY * 0.65, 0,
          0, 0, 0,
        ],
        THREE.InterpolateSmooth
      );
      const rotTrack = new THREE.NumberKeyframeTrack(
        `${cfg.name}.rotation[z]`,
        [0, half, p],
        [0, THREE.MathUtils.degToRad(cfg.rotDeg), 0],
        THREE.InterpolateSmooth
      );
      const idleClip = new THREE.AnimationClip(`heroCardIdle_${idx}`, p, [posTrack, rotTrack]);
      idleClip.optimize();
      idleClip.validate();

      const action = mixer.clipAction(idleClip);
      action.time = idx * 0.65;
      action.setEffectiveWeight(1).play();
      return action;
    });

    const hoverActions = CARD_PROFILES.map((cfg, idx) => {
      const liftTrack = new THREE.VectorKeyframeTrack(
        `${cfg.name}.position`,
        [0, 1],
        [0, -10, 0, 0, -10, 0]
      );
      const scaleTrack = new THREE.VectorKeyframeTrack(
        `${cfg.name}.scale`,
        [0, 1],
        [1.06, 1.06, 1.06, 1.06, 1.06, 1.06]
      );
      const hoverClip = new THREE.AnimationClip(`heroCardHover_${idx}`, 1, [liftTrack, scaleTrack]);
      hoverClip.validate();

      const action = mixer.clipAction(hoverClip);
      action.setEffectiveWeight(0).play();
      return action;
    });

    const breathTracks = CARD_PROFILES.map(
      (cfg) =>
        new THREE.VectorKeyframeTrack(
          `${cfg.name}.scale`,
          [0, 1.6, 3.2],
          [1, 1, 1, 1.028, 1.028, 1.028, 1, 1, 1],
          THREE.InterpolateSmooth
        )
    );
    const breathClip = new THREE.AnimationClip("heroCardsAdditiveBreath", 3.2, breathTracks);
    THREE.AnimationUtils.makeClipAdditive(breathClip);
    breathClip.optimize();
    breathClip.validate();

    const breathAction = mixer.clipAction(breathClip);
    breathAction.play();

    rigRef.current = { root, nodes, mixer, idleActions, hoverActions, breathAction };

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(root);
      rigRef.current = null;
      sceneStore.heroCardEls.forEach((el) => {
        if (el) el.style.transform = "";
      });
    };
  }, []);

  useFrame((_, delta) => {
    const rig = rigRef.current;
    if (!rig) return;

    const dt = Math.min(delta, 0.05);
    const reduced = sceneStore.reducedMotion;
    const isHeroVisible =
      !sceneStore.inspectMode &&
      !sceneStore.routePath.startsWith("/certificates") &&
      sceneStore.scrollProgress <= 0.35;

    if (reduced || !isHeroVisible) {
      rig.breathAction.paused = true;
      for (let i = 0; i < 4; i++) {
        const el = sceneStore.heroCardEls[i];
        if (el && el.style.transform !== "") {
          el.style.transform = "";
        }
      }
      return;
    }

    rig.breathAction.paused = false;

    smoothedPointer.x = THREE.MathUtils.damp(smoothedPointer.x, sceneStore.pointerNDC.x, 7, dt);
    smoothedPointer.y = THREE.MathUtils.damp(smoothedPointer.y, sceneStore.pointerNDC.y, 7, dt);

    for (let i = 0; i < 4; i++) {
      const targetHover = sceneStore.hoveredHeroCard === i ? 1 : 0;
      const w = THREE.MathUtils.damp(hoverWeightsRef.current[i], targetHover, 9, dt);
      hoverWeightsRef.current[i] = w;
      rig.idleActions[i].setEffectiveWeight(1 - w * 0.65);
      rig.hoverActions[i].setEffectiveWeight(w);
    }

    rig.mixer.update(dt);

    for (let i = 0; i < 4; i++) {
      const el = sceneStore.heroCardEls[i];
      if (!el) continue;

      const node = rig.nodes[i];
      const hoverBoost = 1 + hoverWeightsRef.current[i] * 0.85;
      const px = node.position.x + smoothedPointer.x * (6 + i * 1.5) * hoverBoost;
      const py = node.position.y - smoothedPointer.y * (5 + i * 1.2) * hoverBoost;
      const rx = (smoothedPointer.y * 7.5 * hoverBoost).toFixed(2);
      const ry = (smoothedPointer.x * 9.0 * hoverBoost).toFixed(2);
      const rz = THREE.MathUtils.radToDeg(node.rotation.z).toFixed(2);
      const sc = node.scale.x.toFixed(4);

      el.style.transform = `perspective(900px) translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
    }
  });

  return null;
}
