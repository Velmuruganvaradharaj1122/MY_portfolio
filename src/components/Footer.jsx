// src/components/Footer.jsx
import React from "react";
import { Github, Linkedin, Mail, Instagram, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-20 border-t border-[var(--border)] section-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
        <div className="space-y-8 w-full min-w-0 md:w-auto">
          <div className="space-y-2">
            <h2 className="text-[clamp(2rem,10vw,3.75rem)] md:text-[clamp(3.75rem,8vw,8rem)] xl:text-9xl font-black tracking-tighter uppercase leading-none text-[var(--text-primary)]">
              VELMURUGAN <br /> V.
            </h2>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium max-w-sm">
              Designing the future, one pixel at a time.
            </p>
          </div>

          <div className="flex flex-wrap gap-8">
            {[
              { label: "Github", href: "https://github.com/Velmuruganvaradharaj1122" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/velmuruganv11/" },
              { label: "Email", href: "mailto:velmuruganvaradharaj@gmail.com" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-black uppercase tracking-[0.3em] text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="md:text-right space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            Handcrafted in India
          </p>
          <div className="space-y-1">
            <p className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tighter">
              © {new Date().getFullYear()} All Rights Reserved.
            </p>
            <p className="text-sm font-bold text-[var(--text-secondary)] tracking-tight flex items-center md:justify-end gap-1.5">
              Developed with <Heart size={14} className="text-[var(--accent-secondary)] fill-[var(--accent-secondary)]" /> by Velmurugan V.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
