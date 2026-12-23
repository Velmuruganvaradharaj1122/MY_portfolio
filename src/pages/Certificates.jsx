// src/pages/Certificates.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Inspect3DButton from '../components/Inspect3DButton';

import { certificates } from "./certificateData";

const Certificates = () => {
  return (
    <section className="min-h-screen bg-transparent text-[var(--text-primary)] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-[var(--accent-primary)] text-center mb-6">
          My Certificates
        </h1>
        <div className="flex justify-center mb-12">
          <Inspect3DButton section="certificates" accent="#6366f1" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="card-interactive bg-[var(--surface-glass)] backdrop-blur-xl border border-[var(--surface-border)] rounded-2xl p-5 shadow-[var(--shadow-card)]"
            >
              <div className="w-full h-40 bg-[var(--surface-subtle)] rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">{cert.title}</h2>
              <p className="text-[var(--text-muted)] text-sm mt-1">{cert.provider}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={cert.file || cert.image}
                  aria-label={`View ${cert.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors"
                >
                  {cert.file ? "View PDF" : "View image"}
                </a>
                <a
                  href={cert.file || cert.image}
                  aria-label={`Download ${cert.title}`}
                  download
                  className="text-white px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:border-gray-500"
                >
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/" className="text-[var(--accent-primary)] underline underline-offset-4">← Back to Home</Link>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
