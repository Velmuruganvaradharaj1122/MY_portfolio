// src/components/Header.jsx
import React from "react";
import { motion as Motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Award, Briefcase, Code, Search, MapPin } from "lucide-react";
import profileImg from "../assets/vel (2).png";
import walkarooLogo from "../assets/icons/walkaroo-social.webp";

const Header = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 px-6 md:px-12 overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Decorative Glows for Glassmorphism */}
      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-[var(--accent-primary)]/20 rounded-full blur-[120px] pointer-events-none animate-float"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-[var(--accent-secondary)]/15 rounded-full blur-[100px] pointer-events-none animate-float" style={{ animationDelay: '2s' }}></div>

      {/* Background Watermark */}
      <div aria-hidden="true" className="absolute top-20 left-0 text-[20vw] font-black text-black/[0.08] uppercase pointer-events-none select-none leading-none z-0">
        Creative
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content - Takes 7 columns */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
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
              HELLO. <br />
              <span className="text-gradient">I'M VEL.</span>
            </h1>
          </div>

          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-xl leading-relaxed font-medium">
            A results-driven <span className="text-[var(--accent-primary)] font-bold">Full-Stack Developer</span> currently
            innovating at <span className="text-[var(--accent-secondary)] font-bold underline decoration-2 underline-offset-4">Walkaroo International</span>.
            Blending aesthetic design with high-performance code.
          </p>

          <div className="flex flex-wrap gap-6 pt-4">
            <Motion.a
              href="#projects"
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -10px rgba(99,102,241,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-[var(--text-primary)] text-white font-bold rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:bg-[var(--accent-primary)] transition-all flex items-center gap-3 group z-20 relative"
            >
              View My Work
              <div className="w-2 h-2 rounded-full bg-white group-hover:scale-150 transition-transform"></div>
            </Motion.a>
            <Motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-white/40 backdrop-blur-md border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] text-[var(--text-primary)] hover:bg-white/60 hover:border-white/80 font-bold rounded-full transition-all z-20 relative"
            >
              Let's Talk
            </Motion.a>
          </div>
        </Motion.div>

        {/* Right Image Content - Takes 5 columns */}
        <Motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          {/* Main Image Container */}
          <div className="relative w-full max-w-[450px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[8px] border-white/50 bg-white/20 backdrop-blur-2xl group relative z-10">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <img
                  src={profileImg}
                  alt="Velmurugan V"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                />
                {/* Overlay to convert '25 to B'25 */}
                <div aria-hidden="true" className="absolute bottom-6 right-6 bg-gradient-to-r from-[#9d4edd] to-[#ff4d6d] px-6 py-2 rounded-[20px] flex items-center justify-center text-white font-black text-xl tracking-wider shadow-2xl z-50">
                  B'25
                </div>
              </div>
            </div>

            {/* Floating Stat Card 1 */}
            <Motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 md:-right-12 bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 z-30 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                <Award size={24} />
              </div>
              <div>
                <div className="text-3xl font-black text-[var(--accent-primary)] leading-tight">20+</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-black">Projects Completed</div>
              </div>
            </Motion.div>

            {/* Floating Stat Card 2 */}
            <Motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 md:-left-12 bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 z-30 flex items-center gap-4"
            >
              <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-2xl bg-white shadow-inner p-1">
                <img src={walkarooLogo} alt="Walkaroo Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="text-sm font-black text-[var(--text-primary)]">Walkaroo</div>
                <div className="text-[10px] font-bold text-[var(--accent-tertiary)] uppercase tracking-widest">SDE</div>
              </div>
            </Motion.div>

            {/* Floating Card 3 - MERN */}
            <Motion.div
              animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -left-20 bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 z-20 hidden xl:flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                <Code size={16} />
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-600">MERN Stack Expert</div>
            </Motion.div>


            {/* Floating Card 5 - Location */}
            <Motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-[60%] -right-16 bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 z-20 hidden xl:flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                <MapPin size={16} />
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-black">Based in India</div>
            </Motion.div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Header;
