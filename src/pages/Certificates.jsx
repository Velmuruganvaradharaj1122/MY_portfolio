// src/pages/Certificates.jsx
import React from 'react';

const certificates = [
  {
    title: 'Frontend Developer Certification',
    issuer: 'FreeCodeCamp',
    date: '2024',
    image: '/certificates/frontend-cert.png',
    file: '/certificates/frontend-cert.pdf',
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'HackerRank',
    date: '2024',
    image: '/certificates/js-algo.png',
    file: '/certificates/js-algo.pdf',
  },
  {
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2023',
    image: '/certificates/aws.png',
    file: '/certificates/aws.pdf',
  },
];

const Certificates = () => {
  return (
    <section className="min-h-screen bg-[var(--bg-primary)] text-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-blue-400 text-center mb-12">
          My Certificates
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl shadow-black/5"
            >
              <div className="w-full h-40 bg-gray-50 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                {/* Replace with real images in public/certificates */}
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-black">{cert.title}</h3>
              <p className="text-black/60 text-sm mt-1">{cert.issuer} • {cert.date}</p>
              <div className="mt-4 flex gap-3">
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors"
                >
                  View PDF
                </a>
                <a
                  href={cert.file}
                  download
                  className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:border-gray-500"
                >
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="/" className="text-blue-400 hover:underline">← Back to Home</a>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
