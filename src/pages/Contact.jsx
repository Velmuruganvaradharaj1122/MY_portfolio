// src/pages/Contact.jsx
import React from "react";
import { Mail, Phone, Linkedin, Send, MapPin, ExternalLink } from "lucide-react";
import { clearHoverAccent, setHoverAccent } from "../three/sceneStore";
import Inspect3DButton from "../components/Inspect3DButton";

const InfoLine = ({ label, value, href, icon: Icon }) => (
  <div
    onMouseEnter={() => setHoverAccent("#6366f1", 0.75)}
    onMouseLeave={clearHoverAccent}
    className="group border-b border-[var(--border)] py-4"
  >
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="flex justify-between items-center gap-4 group/link"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {Icon && <Icon size={12} className="text-[var(--accent-primary)] shrink-0" />}
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-primary)]">{label}</span>
        </div>
        <span className="block text-sm sm:text-base xl:text-lg font-black text-[var(--text-primary)] uppercase tracking-tighter break-words group-hover/link:translate-x-2 transition-transform duration-500">
          {value}
        </span>
      </div>
      <div className="w-10 h-10 shrink-0 rounded-full border border-[var(--border)] flex items-center justify-center group-hover/link:bg-[var(--accent-primary)] group-hover/link:text-white transition-all duration-500">
        <ExternalLink size={18} />
      </div>
    </a>
  </div>
);

function composeInquiry(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const body = fields.get("message").trim() + "\n\n" + fields.get("name").trim() + "\n" + fields.get("email");
  window.location.href = "mailto:velmuruganvaradharaj@gmail.com?subject=Portfolio%20inquiry&body=" + encodeURIComponent(body);
}

const Contact = () => {
  return (
    <section id="contact" className="section-container min-h-screen flex flex-col justify-center py-20">
      {/* Background Watermark */}
      <div aria-hidden="true" className="text-watermark">
        Contact
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start lg:items-end">
        {/* Left Side: Text */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              LET'S <br />
              <span className="text-gradient">CONNECT.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium max-w-sm">
              Connect with me to discuss software engineering and technology.
            </p>
            <div>
              <Inspect3DButton section="contact" accent="#10b981" />
            </div>
          </div>

          <div className="space-y-0">
            <InfoLine label="Email" value="velmuruganvaradharaj@gmail.com" href="mailto:velmuruganvaradharaj@gmail.com" icon={Mail} />
            <InfoLine label="LinkedIn" value="velmuruganv11" href="https://www.linkedin.com/in/velmuruganv11/" icon={Linkedin} />
            <InfoLine label="Phone" value="+91 70927 43351" href="tel:+917092743351" icon={Phone} />
            <InfoLine label="Location" value="Coimbatore, IN" href="https://www.google.com/maps/search/?api=1&query=Coimbatore%2C%20India" icon={MapPin} />
          </div>
        </div>

        {/* Right Side: Minimalist Form */}
        <div className="lg:col-span-7">
          <div className="bg-[var(--surface-glass)] backdrop-blur-xl rounded-[32px] md:rounded-[40px] p-6 md:p-9 border border-[var(--surface-border)] shadow-[var(--shadow-card)]">
            <form onSubmit={composeInquiry} className="space-y-6 md:space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--text-primary)]">Your Name</label>
                  <input
                    id="contact-name" name="name" required type="text" autoComplete="name"
                    placeholder="your-name"
                    className="w-full bg-transparent border-b-2 border-[var(--border)] py-2.5 font-semibold text-sm md:text-base text-[var(--text-primary)] focus:border-[var(--accent-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)]"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--text-primary)]">Your Email</label>
                  <input
                    id="contact-email" name="email" required type="email" autoComplete="email"
                    placeholder="your-mail-id"
                    className="w-full bg-transparent border-b-2 border-[var(--border)] py-2.5 font-semibold text-sm md:text-base text-[var(--text-primary)] focus:border-[var(--accent-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--text-primary)]">Tell me about your project</label>
                <textarea
                  id="contact-message" name="message" required rows="3"
                  placeholder="I'd love to discuss..."
                  className="w-full bg-transparent border-b-2 border-[var(--border)] py-2.5 font-semibold text-sm md:text-base text-[var(--text-primary)] focus:border-[var(--accent-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] resize-none"
                ></textarea>
              </div>

              <button type="submit" className="px-8 py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-black text-xs md:text-sm uppercase tracking-widest hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-solid)] hover:scale-105 transition-all flex items-center gap-3 group">
                Open email draft
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <p className="text-sm text-[var(--text-secondary)]">Send the draft in your email app. If it doesn't open, email velmuruganvaradharaj@gmail.com directly.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
