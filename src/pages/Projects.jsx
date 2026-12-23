// src/pages/Projects.jsx
import React from "react";
import { motion as Motion } from "framer-motion";
import { Mail, Code } from "lucide-react";
import { clearHoverAccent, setHoverAccent } from "../three/sceneStore";
import Inspect3DButton from "../components/Inspect3DButton";

const ACCENT_CYCLE = ["#6366f1", "#f43f5e", "#10b981", "#6366f1"];

const ProjectCard = ({ project, index }) => {
  const accent = ACCENT_CYCLE[index % ACCENT_CYCLE.length];

  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setHoverAccent(accent, 1)}
      onMouseLeave={clearHoverAccent}
      className="card-interactive group bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] rounded-[48px] p-5 shadow-[var(--shadow-card)]"
    >
      <div className="relative aspect-[16/10] rounded-[48px] overflow-hidden bg-[var(--surface-subtle)] border-2 border-transparent hover:border-[var(--accent-primary)] transition-all duration-700 mb-8">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
        />
        {/* Project Number */}
        <div aria-hidden="true" className="absolute top-8 left-8 text-6xl font-black text-white/40 select-none group-hover:text-[var(--accent-secondary)] transition-colors duration-700">
          0{index + 1}
        </div>

      </div>

      <div className="space-y-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-[1px] bg-[var(--accent-primary)]"></div>
          <div className="flex items-center gap-2">
            <Code size={12} className="text-[var(--accent-primary)]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)]">Web Development</span>
          </div>
        </div>
        <h3 className="text-4xl font-black text-[var(--text-primary)] uppercase tracking-tighter leading-none group-hover:text-[var(--accent-primary)] transition-colors duration-500">
          <span className="">{project.name}</span>
        </h3>
        <p className="text-lg text-[var(--text-secondary)] font-medium max-w-md">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-3">
          {["Request demo", "Request source code"].map((action) => (
            <a
              key={action}
              href={`mailto:velmuruganvaradharaj@gmail.com?subject=${encodeURIComponent(action + " - " + project.name)}`}
              aria-label={`${action} for ${project.name} by email`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-3 text-sm font-bold hover:text-[var(--accent-primary)]"
            >
              <Mail size={16} /> {action}
            </a>
          ))}
        </div>
      </div>
    </Motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      name: "React Bytes",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
      desc: "High-performance reusable React component ecosystem."
    },
    {
      name: "Walkaroo CRM",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      desc: "Comprehensive enterprise resource planning system built with MERN."
    },
    {
      name: "SEO Engine",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      desc: "Advanced search engine optimization and analysis tool."
    },
    {
      name: "E-Store Elite",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
      desc: "Premium e-commerce platform with focus on high-fashion UX."
    },
  ];

  return (
    <section id="projects" className="section-container py-32 flex flex-col justify-center">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        Work
      </div>

      <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <h2 className="text-[clamp(2.5rem,13vw,3.75rem)] md:text-8xl font-black tracking-tighter uppercase leading-none">
            FEATURED <br />
            <span className="text-[var(--text-secondary)]">CREATIONS.</span>
          </h2>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium max-w-xl">
            Crafting digital solutions with precision, performance, and purpose.
          </p>
        </div>
        <Inspect3DButton section="projects" accent="#f43f5e" className="self-start md:self-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {projects.map((proj, index) => (
          <ProjectCard key={index} project={proj} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
