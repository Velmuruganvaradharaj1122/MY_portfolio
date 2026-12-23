// src/pages/ABOUT ME .jsx
import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { GraduationCap, Award, Users, Code, Sparkles, ExternalLink, FileText, X } from "lucide-react";
import profileImg from "../assets/profile-optimized.webp";
import Inspect3DButton from "../components/Inspect3DButton";
import { clearHoverAccent, setHoverAccent } from "../three/sceneStore";

import { certificates } from "./certificateData";
import CertificateDialog from "../components/CertificateDialog";

const About = () => {
  const [showCert, setShowCert] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const stats = [
    { label: "MERN Stack", value: "Full-stack", icon: <Code size={24} />, color: "text-[var(--accent-primary)]" },
    { label: "AI Integration", value: "Focus", icon: <Users size={24} />, color: "text-[var(--accent-tertiary)]" },
    { label: "GPA", value: "8.1", icon: <GraduationCap size={24} />, color: "text-[var(--text-primary)]" },
  ];

  const education = [
    {
      degree: "Computer Science Engineering",
      institution: "Rathinam Technical Campus",
      score: "8.1 CGPA",
      year: "2021 - 2025"
    },
    {
      degree: "Higher Secondary",
      institution: "Kongu Kalvi Nilayam",
      score: "80.21%",
      year: "2019 - 2021"
    },
  ];


  return (
    <section id="about" className="section-container min-h-screen flex flex-col justify-center">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        ABOUT ME
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        {/* Profile Image - Sticky-like on desktop */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <div className="relative">
            <div className="aspect-[4/5] rounded-[48px] overflow-hidden border-[16px] border-[var(--surface-border)] shadow-2xl">
              <img
                src={profileImg}
                alt="Velmurugan V"
                loading="lazy"
                decoding="async"
                width={800}
                height={1280}
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
            {/* Year Badge */}
            <div className="absolute -bottom-6 right-10 bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white px-8 py-4 rounded-3xl font-black text-2xl shadow-2xl">
              '25
            </div>

          </div>
        </Motion.div>

        {/* Content */}
        <Motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col justify-center space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-[clamp(2rem,11vw,3rem)] md:text-7xl font-black tracking-tighter text-[var(--text-primary)] leading-none">
              PASSIONATE <br />
              <span className="text-gradient">INNOVATOR.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] leading-relaxed font-medium max-w-xl">
              I am a results-driven <span className="text-[var(--accent-primary)] font-extrabold">Full-Stack Developer</span> and
              Software Development Engineer (SDE-1) at <span className="text-[var(--accent-secondary)] font-bold">Walkaroo International</span>, focused on creating premium digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 py-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoverAccent(i === 1 ? "#10b981" : "#6366f1", 0.85)}
                onMouseLeave={clearHoverAccent}
                className="card-interactive bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] rounded-3xl p-6 shadow-[var(--shadow-card)] group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className={`${stat.color} opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`}>
                    {stat.icon}
                  </div>
                  <div className={`text-3xl font-black ${stat.color} transition-transform duration-300 group-hover:translate-x-0.5`}>{stat.value}</div>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors duration-300 ml-9">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Education & Action */}
          <div className="space-y-8">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setShowCert(true)}
                onMouseEnter={() => setHoverAccent("#6366f1", 0.9)}
                onMouseLeave={clearHoverAccent}
                className="px-10 py-5 bg-[var(--text-primary)] hover:bg-[var(--accent-primary)] text-[var(--bg-primary)] hover:text-[var(--accent-on-solid)] font-bold rounded-full shadow-[var(--shadow-card)] transition-all flex items-center gap-3 group"
              >
                View My Certificates
                <Award className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </button>
              <a
                href="#contact"
                onMouseEnter={() => setHoverAccent("#f43f5e", 0.9)}
                onMouseLeave={clearHoverAccent}
                className="px-10 py-5 bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] shadow-[var(--shadow-card)] text-[var(--text-primary)] font-bold rounded-full hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-all flex items-center gap-2"
              >
                Connect With Me <ExternalLink size={16} />
              </a>
              <Inspect3DButton section="about" accent="#6366f1" />
            </div>

            {/* Education Cards */}
            <div className="pt-4 space-y-4">
              {education.map((edu, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setHoverAccent(i === 0 ? "#6366f1" : "#f43f5e", 0.8)}
                  onMouseLeave={clearHoverAccent}
                  className="card-interactive group flex justify-between items-start gap-4 bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] shadow-[var(--shadow-card)] rounded-2xl p-5"
                >
                  <div>
                    <h3 className="text-lg font-black text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-300 uppercase tracking-tight">{edu.degree}</h3>
                    <p className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-widest">{edu.institution}</p>
                  </div>
                  <div className="text-sm font-black text-[var(--text-primary)] bg-[var(--surface-pill)] border border-[var(--border)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-on-solid)] group-hover:border-transparent transition-colors duration-300 px-3 py-1 rounded-full whitespace-nowrap">
                    {edu.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Motion.div>
      </div>

      {/* Certificates Modal */}
      {showCert && (
        <CertificateDialog aria-label="Verified certificates" onClose={() => setShowCert(false)} className="fixed inset-0 z-[100] bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col p-6 md:p-12 overflow-y-auto animate-in fade-in slide-in-from-bottom-10 duration-500">
          <button
            aria-label="Close certificates"
            onClick={() => setShowCert(false)}
            className="absolute top-8 right-8 text-[var(--text-primary)] p-4 hover:bg-[var(--surface-pill)] rounded-full transition-all"
          >
            <X size={32} />
          </button>

          <div className="max-w-7xl mx-auto w-full pt-20">
            <div className="mb-16">
              <h3 className="text-[clamp(2rem,10vw,3.75rem)] md:text-8xl font-black tracking-tighter uppercase mb-6">
                VERIFIED <br />
                <span className="text-gradient">CERTIFICATES.</span>
              </h3>
              <div className="w-24 h-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificates.map((cert, idx) => (
                <Motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group"
                >
                  <div className="aspect-video rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--surface-subtle)] mb-6 relative">
                    {cert.image && (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-all duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-100 [@media(hover:hover)]:opacity-0 group-hover:!opacity-100 focus-within:!opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button
                        aria-label={`Preview ${cert.title}`}
                        onClick={() => setSelectedImage(cert.image)}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black"
                      >
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-muted)]">{cert.provider}</span>
                    <h4 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight mt-1">{cert.title}</h4>
                    {cert.file && (
                      <a
                        href={cert.file}
                        aria-label={`View PDF for ${cert.title}`}
                        target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] underline underline-offset-4"
                      >
                        View PDF <FileText size={14} />
                      </a>
                    )}
                  </div>
                </Motion.div>
              ))}
            </div>
          </div>
        </CertificateDialog>
      )}

      {/* Full-size Image Preview */}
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

export default About;
