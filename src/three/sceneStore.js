import { useEffect, useState } from "react";
import { Vector2 } from "three/src/math/Vector2.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { Color } from "three/src/math/Color.js";

const DEFAULT_ACCENT = "#6366f1";

const getInitialReducedMotion = () => {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // ignore storage errors
  }
  return "light";
};

const applyThemeToDocument = (theme) => {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }
};

const initialTheme = getInitialTheme();
applyThemeToDocument(initialTheme);

const getChapterIndex = (progress) => Math.min(4, Math.max(0, Math.round(progress * 4)));

/**
 * Lightweight mutable store read inside R3F's useFrame without triggering
 * React re-renders every animation tick.
 */
export const sceneStore = {
  scrollProgress: 0,
  chapterIndex: 0,
  pointerNDC: new Vector2(0, 0),
  pointerWorld: new Vector3(0, 0, 0),
  pointerActive: false,
  hoverTarget: 0,
  targetAccentColor: new Color(DEFAULT_ACCENT),
  pulseOrigin: new Vector3(0, 0, 0),
  pulseActive: false,
  pulseElapsed: 0,
  inspectMode: false,
  inspectAvailable: false,
  inspectTarget: "home",
  inspectMorphPreset: "auto",
  routePath: "/",
  theme: initialTheme,
  reducedMotion: getInitialReducedMotion(),
  heroCardEls: [null, null, null, null],
  hoveredHeroCard: -1,
};

const inspectListeners = new Set();
const inspectAvailabilityListeners = new Set();
const inspectMorphListeners = new Set();
const reducedMotionListeners = new Set();
const themeListeners = new Set();
let invalidateFn = null;

export function registerInvalidate(fn) {
  invalidateFn = fn;
  return () => {
    if (invalidateFn === fn) invalidateFn = null;
  };
}

export function requestDemandRender() {
  if (invalidateFn) invalidateFn();
}

if (typeof window !== "undefined" && window.matchMedia) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = (event) => {
    sceneStore.reducedMotion = event.matches;
    if (event.matches) {
      sceneStore.pulseActive = false;
    }
    reducedMotionListeners.forEach((cb) => cb(event.matches));
    requestDemandRender();
  };
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", onChange);
  }
}

export function setScrollProgress(progress) {
  const clamped = Math.min(1, Math.max(0, progress));
  const prevChapter = sceneStore.chapterIndex;
  const nextChapter = getChapterIndex(clamped);
  sceneStore.scrollProgress = clamped;
  sceneStore.chapterIndex = nextChapter;
  if (sceneStore.reducedMotion && nextChapter !== prevChapter) {
    requestDemandRender();
  }
}

export function setPointerNDC(x, y) {
  sceneStore.pointerNDC.set(x, y);
  sceneStore.pointerActive = true;
}

export function clearPointerActive() {
  sceneStore.pointerActive = false;
}

export function setHoverAccent(hexColor = DEFAULT_ACCENT, intensity = 1) {
  sceneStore.targetAccentColor.set(hexColor);
  sceneStore.hoverTarget = intensity;
  if (sceneStore.reducedMotion) {
    requestDemandRender();
  }
}

export function clearHoverAccent() {
  sceneStore.targetAccentColor.set(DEFAULT_ACCENT);
  sceneStore.hoverTarget = 0;
  if (sceneStore.reducedMotion) {
    requestDemandRender();
  }
}

export function triggerPulse(worldPoint) {
  if (sceneStore.reducedMotion) return;
  if (worldPoint) {
    sceneStore.pulseOrigin.copy(worldPoint);
  } else {
    sceneStore.pulseOrigin.set(0, 0, 0);
  }
  sceneStore.pulseActive = true;
  sceneStore.pulseElapsed = 0;
}

export function setInspectAvailable(available) {
  if (sceneStore.inspectAvailable === available) return;
  sceneStore.inspectAvailable = available;
  if (!available) setInspectMode(false);
  inspectAvailabilityListeners.forEach((cb) => cb(available));
}

export function setInspectMode(nextValue, targetSection) {
  const boolVal = Boolean(nextValue) && sceneStore.inspectAvailable;
  sceneStore.inspectMode = boolVal;
  if (boolVal && targetSection) {
    sceneStore.inspectTarget = targetSection;
  } else if (!boolVal) {
    sceneStore.inspectTarget = "home";
    setInspectMorphPreset("auto");
  }
  inspectListeners.forEach((cb) => cb(sceneStore.inspectMode));
  if (sceneStore.reducedMotion) {
    requestDemandRender();
  }
}

export function setInspectMorphPreset(preset) {
  sceneStore.inspectMorphPreset = preset;
  inspectMorphListeners.forEach((cb) => cb(preset));
  if (sceneStore.reducedMotion) {
    requestDemandRender();
  }
}

export function registerHeroCard(index, el) {
  sceneStore.heroCardEls[index] = el || null;
}

export function setHoveredHeroCard(index, accentHex) {
  sceneStore.hoveredHeroCard = index;
  if (index >= 0 && accentHex) {
    setHoverAccent(accentHex, 1);
  } else {
    clearHoverAccent();
  }
}

export function setRoutePath(pathname) {
  const next = pathname || "/";
  const changed = sceneStore.routePath !== next;
  sceneStore.routePath = next;
  if (changed && sceneStore.reducedMotion) {
    requestDemandRender();
  }
}

export function useInspectMode() {
  const [inspectMode, setState] = useState(sceneStore.inspectMode);
  useEffect(() => {
    inspectListeners.add(setState);
    return () => inspectListeners.delete(setState);
  }, []);
  return [inspectMode, setInspectMode, sceneStore.inspectTarget];
}

export function useInspectAvailable() {
  const [available, setAvailable] = useState(sceneStore.inspectAvailable);
  useEffect(() => {
    inspectAvailabilityListeners.add(setAvailable);
    setAvailable(sceneStore.inspectAvailable);
    return () => inspectAvailabilityListeners.delete(setAvailable);
  }, []);
  return available;
}

export function useInspectMorphPreset() {
  const [preset, setState] = useState(sceneStore.inspectMorphPreset);
  useEffect(() => {
    inspectMorphListeners.add(setState);
    return () => inspectMorphListeners.delete(setState);
  }, []);
  return [preset, setInspectMorphPreset];
}

export function setTheme(nextTheme) {
  const normalized = nextTheme === "dark" ? "dark" : "light";
  if (sceneStore.theme === normalized) return;
  sceneStore.theme = normalized;
  applyThemeToDocument(normalized);
  try {
    window.localStorage.setItem("portfolio-theme", normalized);
  } catch {
    // ignore storage errors
  }
  themeListeners.forEach((cb) => cb(normalized));
  if (sceneStore.reducedMotion) {
    requestDemandRender();
  }
}

export function toggleTheme() {
  setTheme(sceneStore.theme === "dark" ? "light" : "dark");
}

export function useTheme() {
  const [theme, setState] = useState(sceneStore.theme);
  useEffect(() => {
    themeListeners.add(setState);
    return () => themeListeners.delete(setState);
  }, []);
  return [theme, setTheme, toggleTheme];
}

export function useReducedMotion() {
  const [reduced, setState] = useState(sceneStore.reducedMotion);
  useEffect(() => {
    reducedMotionListeners.add(setState);
    return () => reducedMotionListeners.delete(setState);
  }, []);
  return reduced;
}
