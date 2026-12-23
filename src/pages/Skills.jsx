// src/pages/Skills.jsx
import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code2, Database, Globe, Cpu, Layout, Server,
  Terminal, Layers, Monitor, Binary, Sparkles,
  Search, Shield, Cloud, FileText, ExternalLink, X
} from 'lucide-react';
import { clearHoverAccent, setHoverAccent } from "../three/sceneStore";
import Inspect3DButton from "../components/Inspect3DButton";

// Import all local icons correctly
import iconReact from "../assets/icons/react.png";
import iconNodejs from "../assets/icons/nodejs.png";
import iconMongodb from "../assets/icons/mongodb.png";
import iconJs from "../assets/icons/java-script.png";
import iconTailwind from "../assets/icons/tailwind.png";
import iconPython from "../assets/icons/python.png";
import iconSql from "../assets/icons/sql.png";
import iconCanva from "../assets/icons/canva.png";

import { certificates } from "./certificateData";
import CertificateDialog from "../components/CertificateDialog";

const MarqueeLine = ({ items, direction = 1, speed = 40, paused }) => {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="relative flex overflow-hidden py-10 border-y border-[var(--border)] italic">
      <div
        className={`skill-marquee flex gap-16 whitespace-nowrap min-w-full pause-on-hover ${direction > 0 ? 'animate-marquee-right' : 'animate-marquee-left'
          }`}
        style={{ '--speed': `${speed}s`, animationPlayState: paused ? 'paused' : undefined }}
      >
        {duplicatedItems.map((skill, idx) => (
          <div
            key={idx}
            aria-hidden={idx >= items.length ? true : undefined}
            onMouseEnter={() => setHoverAccent(idx % 2 === 0 ? "#6366f1" : "#f43f5e", 0.8)}
            onMouseLeave={clearHoverAccent}
            className={`flex items-center gap-6 group cursor-default ${idx >= items.length ? "marquee-copy" : ""}`}
          >
            {skill.icon && (
              <img
                src={skill.icon}
                alt=""
                loading="lazy"
                className="w-8 h-8 md:w-12 md:h-12 object-contain transition-all duration-500"
              />
            )}
            <span className="text-4xl md:text-6xl font-black text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-500 uppercase tracking-tighter">
              {skill.name}
            </span>
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] group-hover:scale-150 transition-transform"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const allSkills = [
    { name: "React", icon: iconReact },
    { name: "Node.js", icon: iconNodejs },
    { name: "MongoDB", icon: iconMongodb },
    { name: "JavaScript", icon: iconJs },
    { name: "Tailwind", icon: iconTailwind },
    { name: "Python", icon: iconPython },
    { name: "SQL", icon: iconSql },
    { name: "Figma", icon: iconCanva },
    { name: "SEO", icon: iconReact },
  ];


  return (
    <section id="skills" className="section-container min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        Skills
      </div>

      <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2 className="text-[clamp(2.5rem,13vw,3.75rem)] md:text-8xl font-black tracking-tighter uppercase leading-none">
          TECHNICAL <br />
          <span className="text-[var(--text-secondary)]">EXPERTISE.</span>
        </h2>
        <Inspect3DButton section="skills" accent="#10b981" className="self-start md:self-auto" />
      </div>

      <div className="-mx-6 md:-mx-12 flex flex-col">
        <button type="button" aria-pressed={marqueePaused} onClick={() => setMarqueePaused(value => !value)} className="motion-reduce:hidden self-end mr-6 md:mr-12 mb-3 px-3 py-2 text-xs font-bold rounded-full border border-[var(--border)] bg-[var(--surface-glass)]">
          {marqueePaused ? "Resume skills animation" : "Pause skills animation"}
        </button>
        <MarqueeLine items={allSkills.slice(0, 5)} direction={-1} speed={50} paused={marqueePaused} />
        <MarqueeLine items={allSkills.slice(5)} direction={1} speed={50} paused={marqueePaused} />
      </div>

      {/* Certificates Section */}
      <div className="mt-32 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-[var(--text-primary)]"></div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[var(--text-muted)]">Certifications</span>
            </div>
            <h3 className="text-4xl font-black uppercase tracking-tighter">Verified Certificates</h3>
            <Link to="/certificates/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent-primary)]">
              View and download all certificates <ExternalLink size={16} />
            </Link>
          </div>
          <p className="text-lg text-[var(--text-muted)] font-medium max-w-sm">
            Continuous learning is the key to mastering the digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificates.map((cert, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onMouseEnter={() => setHoverAccent(idx % 2 === 0 ? "#6366f1" : "#f43f5e", 0.75)}
              onMouseLeave={clearHoverAccent}
              className="group border-b border-[var(--border)] pb-10"
            >
              <button
                aria-label={`Preview ${cert.title}`}
                className="block w-full card-interactive aspect-video rounded-[32px] overflow-hidden bg-[var(--surface-subtle)] border border-[var(--surface-border)] shadow-[var(--shadow-card)] mb-6 relative cursor-pointer"
                onClick={() => cert.image && setSelectedImage(cert.image)}
              >
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  />
                ) : cert.file ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white p-6 text-center group-hover:bg-gray-800 transition-colors">
                    <FileText size={48} className="text-gray-400 mb-4 group-hover:text-white group-hover:scale-110 transition-all duration-500" />
                    <span className="font-black text-xl uppercase tracking-tighter italic">
                      {cert.title}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 mt-2 tracking-widest uppercase">
                      PDF Certificate
                    </span>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white font-black text-2xl uppercase tracking-tighter italic p-4 text-center">
                    {cert.title}
                  </div>
                )}
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                {cert.image && (
                  <div className="absolute top-6 right-6 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <ExternalLink size={18} />
                  </div>
                )}
              </button>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-muted)]">{cert.provider}</span>
                <h4 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight mt-1">{cert.title}</h4>
                <div className="flex gap-6 mt-4">
                  {cert.file && (
                    <a
                      href={cert.file}
                      aria-label={`View PDF for ${cert.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-gray-400 transition-colors"
                    >
                      PDF <FileText size={14} />
                    </a>
                  )}
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <CertificateDialog aria-label="Certificate image preview" onClose={() => setSelectedImage(null)}
          className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <button
            aria-label="Close preview"
            className="absolute top-10 right-10 text-white p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Certificate Preview"
            className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl border-8 border-white animate-in zoom-in-95 duration-500"
          />
        </CertificateDialog>
      )}
    </section>
  );
};

export default Skills;
