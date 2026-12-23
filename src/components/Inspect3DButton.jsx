import React from "react";
import { Orbit } from "lucide-react";
import {
  clearHoverAccent,
  setHoverAccent,
  setInspectMode,
  useInspectMode,
  useInspectAvailable,
} from "../three/sceneStore";

export default function Inspect3DButton({ section = "home", accent = "#6366f1", className = "" }) {
  const [inspectMode, , inspectTarget] = useInspectMode();
  const available = useInspectAvailable();
  const isInspectingThis = inspectMode && inspectTarget === section;

  return (
    <button
      type="button"
      disabled={!available}
      title={!available ? "3D inspection requires WebGL" : undefined}
      aria-pressed={isInspectingThis}
      onClick={() => setInspectMode(!isInspectingThis, section)}
      onMouseEnter={() => setHoverAccent(accent, 0.9)}
      onMouseLeave={clearHoverAccent}
      className={`px-6 py-4 bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] shadow-[var(--shadow-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] font-bold text-xs uppercase tracking-widest rounded-full transition-all inline-flex items-center gap-2 z-20 relative disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      <Orbit size={16} className="text-[var(--accent-primary)]" />
      {!available ? "3D unavailable" : isInspectingThis ? "Exit 3D" : "Inspect 3D"}
    </button>
  );
}
