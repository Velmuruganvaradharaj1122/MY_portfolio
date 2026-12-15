// src/pages/Contact.jsx
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Send, MapPin, ExternalLink } from "lucide-react";

const InfoLine = ({ label, value, href, icon: Icon }) => (
  <div className="group border-b border-gray-100 py-8">
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="flex justify-between items-end group/link"
    >
      <div>
        <div className="flex items-center gap-2 mb-2">
          {Icon && <Icon size={12} className="text-[var(--accent-primary)]" />}
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black">{label}</span>
        </div>
        <span className="text-2xl md:text-3xl font-black text-[var(--text-primary)] uppercase tracking-tighter group-hover/link:translate-x-2 transition-transform duration-500">
          {value}
        </span>
      </div>
      <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center group-hover/link:bg-[var(--accent-primary)] group-hover/link:text-white transition-all duration-500">
        <ExternalLink size={20} />
      </div>
    </a>
  </div>
);

const Contact = () => {
  return (
    <section id="contact" className="section-container min-h-screen flex flex-col justify-center py-32">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        Contact
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
        {/* Left Side: Text */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-4">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              LET'S <br />
              <span className="text-gradient">CONNECT.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium max-w-sm">
              Connect with me to discuss software engineering and technology.
            </p>
          </div>

          <div className="space-y-0">
            <InfoLine label="Email" value="velmuruganvaradharaj@gmail.com" href="mailto:velmuruganvaradharaj@gmail.com" icon={Mail} />
            <InfoLine label="LinkedIn" value="velmuruganv11" href="https://www.linkedin.com/in/velmuruganv11/" icon={Linkedin} />
            <InfoLine label="Phone" value="+91 70927 43351" href="tel:+917092743351" icon={Phone} />
            <InfoLine label="Location" value="Coimbatore, IN" icon={MapPin} />
          </div>
        </div>

        {/* Right Side: Minimalist Form */}
        <div className="lg:col-span-7">
          <div className="bg-gray-50 rounded-[64px] p-8 md:p-16 border border-gray-100">
            <form className="space-y-12" onSubmit={(event) => {
event.preventDefault();
const data = new FormData(event.currentTarget);
window.location.href = "mailto:velmuruganvaradharaj@gmail.com?subject=" + encodeURIComponent("Portfolio inquiry from " + data.get("name")) + "&body=" + encodeURIComponent(data.get("message") + "\nReply to: " + data.get("email"));
}}> 
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-black">Your Name</label>
                  <input
                    type="text" name="name" required
                    placeholder="your-name"
                    className="w-full bg-transparent border-b-2 border-gray-200 py-4 font-bold text-xl focus:border-[var(--accent-primary)] outline-none transition-colors placeholder:text-gray-300"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-black">Your Email</label>
                  <input
                    type="email" name="email" required
                    placeholder="your-mail-id"
                    className="w-full bg-transparent border-b-2 border-gray-200 py-4 font-bold text-xl focus:border-[var(--accent-primary)] outline-none transition-colors placeholder:text-gray-500"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-black">Tell me ABOUT ME  your project</label>
                <textarea
                  rows="4" name="message" required
                  placeholder="I'd love to discuss..."
                  className="w-full bg-transparent border-b-2 border-gray-200 py-4 font-bold text-xl focus:border-[var(--accent-primary)] outline-none transition-colors placeholder:text-gray-300 resize-none"
                ></textarea>
              </div>

              <button className="px-12 py-6 bg-[var(--text-primary)] text-white rounded-full font-black text-lg uppercase tracking-widest hover:bg-[var(--accent-primary)] hover:scale-105 transition-all flex items-center gap-4 group">
                Open email draft
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
