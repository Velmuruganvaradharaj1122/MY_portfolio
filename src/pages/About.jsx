// src/pages/ABOUT ME .jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Users, Code, Sparkles, ExternalLink, FileText, X } from "lucide-react";
import profileImg from "../assets/p1.png";

// Import certificate images
import imgHtmlCssJs from "../assets/certificates/images/HTML,CSS,JS.png";
import imgJs from "../assets/certificates/images/JS.png";
import imgMySql from "../assets/certificates/images/MySql.png";
import imgReact from "../assets/certificates/images/React.js.png";
import imgSql from "../assets/certificates/images/SQL.png";
import imgUiux from "../assets/certificates/images/UIUX-Figma.png";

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

  const certificates = [
    { title: "HTML, CSS & JS", image: imgHtmlCssJs, file: pdfHtmlCssJs, provider: "Coursera" },
    { title: "JavaScript Practical", image: imgJs, file: pdfJs, provider: "Crash Course" },
    { title: "React.js Mastery", image: imgReact, provider: "Udemy" },
    { title: "MySQL for Beginners", image: imgMySql, file: pdfMySql, provider: "Udemy" },
    { title: "SQL Certification", image: imgSql, file: pdfSql, provider: "HackerRank" },
    { title: "UI/UX Design with Figma", image: imgUiux, file: pdfUiux, provider: "Figma" },
    { title: "Object Detection App", file: pdfObjectDetection, provider: "Project Cert" },
    { title: "GUVI Certification 5", image: guvi5, provider: "GUVI" },
    { title: "GUVI Certification 1", image: guvi1, provider: "GUVI" },
    { title: "GUVI Certification 2", image: guvi2, provider: "GUVI" },
    { title: "GUVI Certification 3", image: guvi3, provider: "GUVI" },
    { title: "GUVI Certification 4", image: guvi4, provider: "GUVI" },
    { title: "GUVI Certification 6", image: guvi6, provider: "GUVI" },
    { title: "GUVI Certification 7", image: guvi7, provider: "GUVI" },
  ];

  return (
    <section id="about" className="section-container min-h-screen flex flex-col justify-center">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        ABOUT ME
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        {/* Profile Image - Sticky-like on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <div className="relative">
            <div className="aspect-[4/5] rounded-[48px] overflow-hidden border-[16px] border-white shadow-2xl">
              <img
                src={profileImg}
                alt="Velmurugan V"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
              />
            </div>
            {/* Year Badge */}
            <div className="absolute -bottom-6 right-10 bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white px-8 py-4 rounded-3xl font-black text-2xl shadow-2xl">
              '25
            </div>

          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col justify-center space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[var(--text-primary)] leading-none">
              PASSIONATE <br />
              <span className="text-gradient">INNOVATOR.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] leading-relaxed font-medium max-w-xl">
              I am a results-driven <span className="text-[var(--accent-primary)] font-extrabold">Full-Stack Developer</span> and
              Software Development Engineer (SDE-1) at <span className="text-[var(--accent-secondary)] font-bold">Walkaroo International</span>, focused on creating premium digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 py-4">
            {stats.map((stat, i) => (
              <div key={i} className="border-t border-gray-200 pt-6 group">
                <div className="flex items-center gap-3 mb-1">
                  <div className={`${stat.color} opacity-40 group-hover:opacity-100 transition-opacity`}>
                    {stat.icon}
                  </div>
                  <div className={`text-3xl font-black ${stat.color}`}>{stat.value}</div>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-600 ml-9">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Education & Action */}
          <div className="space-y-8">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setShowCert(true)}
                className="px-10 py-5 bg-[var(--text-primary)] hover:bg-[var(--accent-primary)] text-white font-bold rounded-full shadow-2xl shadow-black/10 transition-all flex items-center gap-3 group"
              >
                View My Certificates
                <Award className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </button>
              <a
                href="#contact"
                className="px-10 py-5 border-2 border-gray-200 text-[var(--text-primary)] font-bold rounded-full hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-all flex items-center gap-2"
              >
                Connect With Me <ExternalLink size={16} />
              </a>
            </div>

            {/* Minimal Education List */}
            <div className="pt-8 space-y-6">
              {education.map((edu, i) => (
                <div key={i} className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-lg font-black text-[var(--text-primary)] uppercase tracking-tight">{edu.degree}</h4>
                    <p className="text-sm font-bold text-gray-600 uppercase tracking-widest">{edu.institution}</p>
                  </div>
                  <div className="text-sm font-black text-[var(--text-primary)] bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">
                    {edu.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificates Modal */}
      {showCert && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col p-6 md:p-12 overflow-y-auto animate-in fade-in slide-in-from-bottom-10 duration-500">
          <button
            onClick={() => setShowCert(false)}
            className="absolute top-8 right-8 text-[var(--text-primary)] p-4 hover:bg-gray-100 rounded-full transition-all"
          >
            <X size={32} />
          </button>

          <div className="max-w-7xl mx-auto w-full pt-20">
            <div className="mb-16">
              <h3 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6">
                VERIFIED <br />
                <span className="text-gradient">CERTIFICATES.</span>
              </h3>
              <div className="w-24 h-2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificates.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group"
                >
                  <div className="aspect-video rounded-3xl overflow-hidden border border-gray-100 bg-gray-50 mb-6 relative">
                    {cert.image && (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover transition-all duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button
                        onClick={() => setSelectedImage(cert.image)}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black"
                      >
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black">{cert.provider}</span>
                    <h4 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight mt-1">{cert.title}</h4>
                    {cert.file && (
                      <a
                        href={cert.file}
                        target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-xs font-bold uppercase tracking-widest text-black underline underline-offset-4"
                      >
                        View PDF <FileText size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full-size Image Preview */}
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

export default About;
