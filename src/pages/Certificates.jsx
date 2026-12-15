import React from 'react';
import { Link } from 'react-router-dom';
import html from '../assets/certificates/Coursera(HTML,CSS,JS).pdf';
import mysql from '../assets/certificates/MySql for beginers.pdf';
import sql from '../assets/certificates/SQL certificate.pdf';
import js from '../assets/certificates/js Practicals crash course.pdf';
import figma from '../assets/certificates/ui&ux with figma.pdf';
const certificates = [{title:'HTML, CSS & JavaScript',file:html},{title:'MySQL for Beginners',file:mysql},{title:'SQL Certification',file:sql},{title:'JavaScript Practical Course',file:js},{title:'UI/UX with Figma',file:figma}];
export default function Certificates() {
 return <section className="min-h-screen bg-[var(--bg-primary)] py-20 px-6"><div className="max-w-6xl mx-auto"><h1 className="text-4xl font-bold text-center mb-12">My Certificates</h1><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{certificates.map(({title,file})=><article key={title} className="bg-white text-black border rounded-2xl p-5 shadow"><h2 className="text-xl font-semibold">{title}</h2><div className="mt-4 flex flex-wrap gap-3"><a href={file} target="_blank" rel="noopener noreferrer" className="underline">View PDF</a><a href={file} download className="underline">Download</a></div></article>)}</div><Link to="/" className="inline-block mt-10 underline">Back to Home</Link></div></section>;
}
