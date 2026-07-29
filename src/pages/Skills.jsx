// src/pages/Skills.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2, Database, Globe, Cpu, Layout, Server,
  Terminal, Layers, Monitor, Binary, Sparkles,
  Search, Shield, Cloud, FileText, ExternalLink, X
} from 'lucide-react';

// Import all local icons correctly
import iconReact from "../assets/icons/react.png";
import iconNodejs from "../assets/icons/nodejs.png";
import iconMongodb from "../assets/icons/mongodb.png";
import iconJs from "../assets/icons/java-script.png";
import iconHtml from "../assets/icons/html-5.png";
import iconCss from "../assets/icons/css-3.png";
import iconTailwind from "../assets/icons/tailwind.png";
import iconPython from "../assets/icons/python.png";
import iconSql from "../assets/icons/sql.png";
import iconGithub from "../assets/icons/github.png";
import iconVscode from "../assets/icons/vscode.png";
import iconCanva from "../assets/icons/canva.png";

// Import certificate images
import imgHtmlCssJs from "../assets/certificates/images/HTML,CSS,JS.png";
import imgJs from "../assets/certificates/images/JS.png";
import imgMySql from "../assets/certificates/images/MySql.png";
import imgReact from "../assets/certificates/images/React.js.png";
import imgSql from "../assets/certificates/images/SQL.png";
import imgUiux from "../assets/certificates/images/UIUX-Figma.png";
import imgObjectDetection from "../assets/certificates/images/ObjectDetection.png";

// Import GUVI certificates
import guvi1 from "../assets/certificates/guvi/GuviCertification - 0XvxL58Neocbw0ju.png";
import guvi2 from "../assets/certificates/guvi/GuviCertification - 7FYM9OILVPBhvJgg.png";
import guvi3 from "../assets/certificates/guvi/GuviCertification - EkVrBIV9lkYieIGm.png";
import guvi4 from "../assets/certificates/guvi/GuviCertification - GfHtQMzcsCzeGWeo.png";
import guvi5 from "../assets/certificates/guvi/GuviCertification - hKZexTm00Cp1lOEz.png";
import guvi6 from "../assets/certificates/guvi/GuviCertification - lF0QwVESTgUtoS4O.png";
import guvi7 from "../assets/certificates/guvi/GuviCertification - tdj3rFWDMLwDVMWa.png";

// Import certificate PDFs
import pdfHtmlCssJs from "../assets/certificates/Coursera(HTML,CSS,JS).pdf";
import pdfMySql from "../assets/certificates/MySql for beginers.pdf";
import pdfObjectDetection from "../assets/certificates/Obeject Dection web application.pdf";
import pdfSql from "../assets/certificates/SQL certificate.pdf";
import pdfUdemy1 from "../assets/certificates/UC-155633c7-2718-4347-9d1b-5021c2d41ac6.pdf";
import pdfUdemy2 from "../assets/certificates/UC-92afccf4-94f8-427f-8ed3-fc5e066baf42.pdf";
import pdfJs from "../assets/certificates/js Practicals crash course.pdf";
import pdfUiux from "../assets/certificates/ui&ux with figma.pdf";

const MarqueeLine = ({ items, direction = 1, speed = 40 }) => {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="relative flex overflow-hidden py-10 border-y border-gray-100 italic">
      <div
        className={`flex gap-16 whitespace-nowrap min-w-full pause-on-hover ${direction > 0 ? 'animate-marquee-right' : 'animate-marquee-left'
          }`}
        style={{ '--speed': `${speed}s` }}
      >
        {duplicatedItems.map((skill, idx) => (
          <div key={idx} className="flex items-center gap-6 group cursor-default">
            {skill.icon && (
              <img
                src={skill.icon}
                alt={skill.name}
                loading="lazy"
                className="w-8 h-8 md:w-12 md:h-12 object-contain transition-all duration-500"
              />
            )}
            <span className="text-4xl md:text-6xl font-black text-black group-hover:text-[var(--accent-primary)] transition-colors duration-500 uppercase tracking-tighter">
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

  const certificates = [
    { title: "HTML , CSS , TAILWIND CSS", image: guvi5, provider: "GUVI" },
    { title: "JS BASICS", image: guvi1, provider: "GUVI" },
    { title: "DATABASE FOR FULL STACK", image: guvi2, provider: "GUVI" },
    { title: "REACT.js", image: guvi3, provider: "GUVI" },
    { title: "NODE.js", image: guvi4, provider: "GUVI" },
    { title: "advance js", image: guvi6, provider: "GUVI" },
    { title: "IIT-M FULL STACK DEVELOPMENT WITH AI TOOLS", image: guvi7, provider: "IIT Madras" },
    { title: "Object Detection App", image: imgObjectDetection, file: pdfObjectDetection, provider: "Udemy" },
    { title: "HTML, CSS & JS", image: imgHtmlCssJs, file: pdfHtmlCssJs, provider: "Coursera" },
    { title: "JavaScript Practical", image: imgJs, file: pdfJs, provider: "Crash Course" },
    { title: "React.js Mastery", image: imgReact, provider: "Udemy" },
    { title: "MySQL for Beginners", image: imgMySql, file: pdfMySql, provider: "Udemy" },
    { title: "SQL Certification", image: imgSql, file: pdfSql, provider: "HackerRank" },
    { title: "UI/UX Design with Figma", image: imgUiux, file: pdfUiux, provider: "Figma" },
  ];

  return (
    <section id="skills" className="section-container min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        Skills
      </div>

      <div className="mb-20">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
          TECHNICAL <br />
          <span className="text-[var(--text-secondary)]">EXPERTISE.</span>
        </h2>
      </div>

      <div className="-mx-6 md:-mx-12 flex flex-col">
        <MarqueeLine items={allSkills.slice(0, 5)} direction={-1} speed={50} />
        <MarqueeLine items={allSkills.slice(5)} direction={1} speed={50} />
      </div>

      {/* Certificates Section */}
      <div className="mt-32 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-black"></div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">Certifications</span>
            </div>
            <h3 className="text-4xl font-black uppercase tracking-tighter">Verified Certificates</h3>
          </div>
          <p className="text-lg text-gray-400 font-medium max-w-sm">
            Continuous learning is the key to mastering the digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group border-b border-gray-100 pb-10"
            >
              <div
                className="aspect-video rounded-[32px] overflow-hidden bg-gray-50 border border-gray-100 mb-6 relative cursor-pointer"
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
                  <div className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <ExternalLink size={18} />
                  </div>
                )}
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">{cert.provider}</span>
                <h4 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight mt-1">{cert.title}</h4>
                <div className="flex gap-6 mt-4">
                  {cert.file && (
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-gray-400 transition-colors"
                    >
                      PDF <FileText size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <button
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
        </div>
      )}
    </section>
  );
};

export default Skills;
