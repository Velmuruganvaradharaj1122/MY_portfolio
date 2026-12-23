import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { X } from "lucide-react";
import PortfolioScene from "./PortfolioScene";
import {
  setInspectMode,
  setInspectAvailable,
  setInspectMorphPreset,
  useInspectMode,
  useInspectMorphPreset,
  useReducedMotion,
} from "./sceneStore";

const MORPH_PRESETS = [
  { id: "auto", label: "Auto" },
  { id: "organic", label: "Organic" },
  { id: "crystal", label: "Crystal" },
  { id: "kinetic", label: "Kinetic" },
];

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    setInspectAvailable(false);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const CssMeshFallback = () => (
  <div className="bg-mesh">
    <div className="mesh-blob mesh-blob-1"></div>
    <div className="mesh-blob mesh-blob-2"></div>
  </div>
);

export default function SceneCanvas({ eventSource }) {
  const [inspectMode, , inspectTarget] = useInspectMode();
  const [morphPreset] = useInspectMorphPreset();
  const reducedMotion = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  const canvasElRef = useRef(null);
  const exitBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasInspectingRef = useRef(false);

  // Lock page scroll & manage focus when entering/exiting Inspect 3D
  useEffect(() => {
    if (inspectMode) {
      wasInspectingRef.current = true;
      previousFocusRef.current = document.activeElement;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const frameId = requestAnimationFrame(() => {
        exitBtnRef.current?.focus();
      });

      const onKeyDown = (e) => {
        if (e.key === "Escape") setInspectMode(false);
        if (e.key !== "Tab") return;
        const buttons = [...exitBtnRef.current?.closest("[role=dialog]")?.querySelectorAll("button") || []];
        const first = buttons[0];
        const last = buttons.at(-1);
        if ((e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
      };
      window.addEventListener("keydown", onKeyDown);

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }

    if (wasInspectingRef.current) {
      wasInspectingRef.current = false;
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    }
    return undefined;
  }, [inspectMode]);

  // Clean up webglcontextlost/restored listeners on unmount
  useEffect(() => {
    return () => {
      const dom = canvasElRef.current;
      if (dom?._cleanupContextListeners) {
        dom._cleanupContextListeners();
      }
    };
  }, []);

  return (
    <WebGLErrorBoundary fallback={<CssMeshFallback />}>
      {contextLost && <CssMeshFallback />}
      <div
        aria-hidden={!inspectMode || contextLost}
        style={contextLost ? { visibility: "hidden" } : undefined}
        className={`fixed inset-0 transition-opacity duration-500 ${
          inspectMode
            ? "z-30 pointer-events-auto cursor-grab active:cursor-grabbing"
            : "z-0 pointer-events-none"
        }`}
      >
        <Canvas
          frameloop={contextLost ? "never" : reducedMotion ? "demand" : "always"}
          dpr={window.matchMedia("(pointer: coarse)").matches ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 7], fov: 42, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          eventSource={eventSource || undefined}
          eventPrefix="client"
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            canvasElRef.current = dom;
            const handleLost = (event) => {
              event.preventDefault();
              setInspectAvailable(false);
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
              setInspectAvailable(true);
            };
            dom.addEventListener("webglcontextlost", handleLost);
            dom.addEventListener("webglcontextrestored", handleRestored);
            dom._cleanupContextListeners = () => {
              dom.removeEventListener("webglcontextlost", handleLost);
              dom.removeEventListener("webglcontextrestored", handleRestored);
            };
            setInspectAvailable(true);
          }}
        >
          <PortfolioScene />
        </Canvas>
      </div>

      {inspectMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="3D inspection controls"
          className="fixed bottom-3 left-3 right-3 sm:bottom-6 sm:left-auto sm:right-6 z-40 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-[var(--surface-glass-strong)] backdrop-blur-xl border border-[var(--surface-border)] shadow-2xl rounded-2xl sm:rounded-full px-3 sm:px-5 py-3"
        >
          {inspectTarget === "home" ? (
            <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-1.5 sm:pr-2 sm:border-r border-[var(--border)]">
              {MORPH_PRESETS.map((preset) => {
                const active = morphPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setInspectMorphPreset(preset.id)}
                    className={`px-2 sm:px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-[var(--accent-primary)] text-[var(--accent-on-solid)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-pill)]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-[var(--accent-on-solid)] text-[11px] font-bold uppercase tracking-wider">
              {inspectTarget} 3D
            </span>
          )}
          <span className="hidden sm:inline text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
            Drag to orbit · Scroll to zoom
          </span>
          <button
            ref={exitBtnRef}
            type="button"
            onClick={() => setInspectMode(false)}
            className="inline-flex shrink-0 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold uppercase tracking-wider hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-solid)] transition-colors"
          >
            Exit 3D <X size={14} />
          </button>
        </div>
      )}
    </WebGLErrorBoundary>
  );
}
