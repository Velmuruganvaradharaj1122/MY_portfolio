// src/components/Header.jsx
import React from "react";
import { motion as Motion } from "framer-motion";
import { Award, Code, MapPin } from "lucide-react";
import profileImg from "../assets/vel-optimized.webp";
import walkarooLogo from "../assets/icons/walkaroo-social.webp";
import Inspect3DButton from "./Inspect3DButton";
import {
  clearHoverAccent,
  registerHeroCard,
  setHoverAccent,
  setHoveredHeroCard,
  triggerPulse,
} from "../three/sceneStore";

const Header = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 px-6 md:px-12 overflow-hidden"
    >
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        data-watermark="Creative"
        className="hero-watermark absolute top-20 left-0 text-[20vw] font-black uppercase pointer-events-none select-none leading-none z-0"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content - Takes 7 columns */}
        <Motion.div
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 z-10 space-y-8"
        >
          <div className="space-y-4">
            <Motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-[1px] bg-[var(--text-primary)]"></div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[var(--text-secondary)]">
                Web Developer & SEO Specialist
              </span>
            </Motion.div>

            <h1 className="text-huge text-[var(--text-primary)]">
              <span className="sr-only">Velmurugan V, Full-Stack Developer. </span>HELLO. <br />
              <span className="text-gradient">I'M VEL.</span>
            </h1>
          </div>

          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-xl leading-relaxed font-medium">
            A results-driven <span className="text-[var(--accent-primary)] font-bold">Full-Stack Developer</span> currently
            innovating at <span className="text-[var(--accent-secondary)] font-bold underline decoration-2 underline-offset-4">Walkaroo International</span>.
            Blending aesthetic design with high-performance code.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-4">
            <Motion.a
              href="#projects"
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -10px rgba(99,102,241,0.4)" }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setHoverAccent("#6366f1", 1)}
              onMouseLeave={clearHoverAccent}
              className="px-10 py-5 bg-[var(--text-primary)] text-[var(--bg-primary)] font-bold rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-solid)] transition-all flex items-center gap-3 group z-20 relative"
            >
              View My Work
              <div className="w-2 h-2 rounded-full bg-current group-hover:scale-150 transition-transform"></div>
            </Motion.a>
            <Motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setHoverAccent("#f43f5e", 1)}
              onMouseLeave={clearHoverAccent}
              className="px-10 py-5 bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] shadow-[0_8px_32px_rgba(0,0,0,0.06)] text-[var(--text-primary)] hover:border-[var(--accent-secondary)] font-bold rounded-full transition-all z-20 relative"
            >
              Let's Talk
            </Motion.a>
            <Inspect3DButton section="home" accent="#10b981" />
          </div>
        </Motion.div>

        {/* Right Image Content - Takes 5 columns */}
        <Motion.div
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          {/* Main Image Container */}
          <div className="relative w-full max-w-[450px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-[8px] border-[var(--surface-border)] bg-[var(--surface-glass)] backdrop-blur-2xl group relative z-10">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <img
                  src={profileImg}
                  alt="Velmurugan V"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  width={408}
                  height={612}
                />
                {/* Overlay to convert '25 to B'25 */}
                <div aria-hidden="true" className="absolute bottom-6 right-6 bg-gradient-to-r from-[#9d4edd] to-[#ff4d6d] px-6 py-2 rounded-[20px] flex items-center justify-center text-white font-black text-xl tracking-wider shadow-2xl z-50">
                  B'25
                </div>
              </div>
            </div>

            {/* Floating Stat Card 1 */}
            <Motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              className="absolute -top-6 right-0 md:-right-12 z-30"
            >
              <div
                ref={(el) => registerHeroCard(0, el)}
                onMouseEnter={() => setHoveredHeroCard(0, "#6366f1")}
                onMouseLeave={() => setHoveredHeroCard(-1)}
                onClick={() => triggerPulse()}
                className="bg-[var(--surface-glass)] backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-[var(--surface-border)] flex items-center gap-4 cursor-pointer will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)]"
              >
                <div className="w-12 h-12 bg-indigo-500/15 rounded-2xl flex items-center justify-center text-[var(--accent-primary)]">
                  <Award size={24} />
                </div>
                <div>
                  <div className="text-3xl font-black text-[var(--accent-primary)] leading-tight">20+</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-[var(--text-primary)]">Projects Completed</div>
                </div>
              </div>
            </Motion.div>

            {/* Floating Stat Card 2 */}
            <Motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.47, ease: "easeOut" }}
              className="absolute -bottom-6 left-0 md:-left-12 z-30"
            >
              <div
                ref={(el) => registerHeroCard(1, el)}
                onMouseEnter={() => setHoveredHeroCard(1, "#10b981")}
                onMouseLeave={() => setHoveredHeroCard(-1)}
                onClick={() => triggerPulse()}
                className="bg-[var(--surface-glass)] backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-[var(--surface-border)] flex items-center gap-4 cursor-pointer will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(16,185,129,0.2)]"
              >
                <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-2xl bg-white shadow-inner p-1">
                  <img src={walkarooLogo} alt="Walkaroo Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="text-sm font-black text-[var(--text-primary)]">Walkaroo</div>
                  <div className="text-[10px] font-bold text-[var(--accent-tertiary)] uppercase tracking-widest">SDE</div>
                </div>
              </div>
            </Motion.div>

            {/* Floating Card 3 - MERN */}
            <Motion.div
              initial={{ opacity: 0, x: -20, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.59, ease: "easeOut" }}
              className="absolute top-1/2 -left-20 z-20 hidden xl:block"
            >
              <div
                ref={(el) => registerHeroCard(2, el)}
                onMouseEnter={() => setHoveredHeroCard(2, "#6366f1")}
                onMouseLeave={() => setHoveredHeroCard(-1)}
                onClick={() => triggerPulse()}
                className="bg-[var(--surface-glass)] backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-[var(--surface-border)] flex items-center gap-3 cursor-pointer will-change-transform transition-shadow duration-300 hover:shadow-[0_16px_32px_rgba(99,102,241,0.2)]"
              >
                <div className="w-8 h-8 bg-indigo-500/15 rounded-lg flex items-center justify-center text-[var(--accent-primary)]">
                  <Code size={16} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">MERN Stack Expert</div>
              </div>
            </Motion.div>

            {/* Floating Card 4 - Location */}
            <Motion.div
              initial={{ opacity: 0, x: 20, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.71, ease: "easeOut" }}
              className="absolute top-[60%] -right-16 z-20 hidden xl:block"
            >
              <div
                ref={(el) => registerHeroCard(3, el)}
                onMouseEnter={() => setHoveredHeroCard(3, "#f43f5e")}
                onMouseLeave={() => setHoveredHeroCard(-1)}
                onClick={() => triggerPulse()}
                className="bg-[var(--surface-glass)] backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-[var(--surface-border)] flex items-center gap-3 cursor-pointer will-change-transform transition-shadow duration-300 hover:shadow-[0_16px_32px_rgba(244,63,94,0.2)]"
              >
                <div className="w-8 h-8 bg-emerald-500/15 rounded-lg flex items-center justify-center text-[var(--accent-tertiary)]">
                  <MapPin size={16} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[var(--text-primary)]">Based in India</div>
              </div>
            </Motion.div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Header;
