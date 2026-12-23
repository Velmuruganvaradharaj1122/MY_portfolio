// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { setInspectMode, useTheme } from "../three/sceneStore";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, , toggleTheme] = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: import.meta.env.BASE_URL + "#home" },
    { name: "About Me", href: import.meta.env.BASE_URL + "#about" },
    { name: "Skills", href: import.meta.env.BASE_URL + "#skills" },
    { name: "Projects", href: import.meta.env.BASE_URL + "#projects" },
    { name: "Contact", href: import.meta.env.BASE_URL + "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-[var(--surface-nav)] border-[var(--border)] py-4"
          : "bg-transparent border-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center">
          <a
            href={import.meta.env.BASE_URL + "#home"}
            onClick={() => setInspectMode(false)}
            className="text-xl font-black tracking-tighter uppercase text-[var(--text-primary)]"
          >
            Velmurugan<span className="text-[var(--accent-primary)]">.</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          <ul className="flex items-center space-x-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setInspectMode(false)}
                  className="text-[13px] font-bold uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors relative group"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-glass)] border border-[var(--surface-border)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
          >
            {isDark ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-[var(--accent-primary)]" />}
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-glass)] border border-[var(--surface-border)] text-[var(--text-primary)] text-[11px] font-bold uppercase tracking-wider"
          >
            {isDark ? <Sun size={14} className="text-amber-400" /> : <Moon size={14} className="text-[var(--accent-primary)]" />}
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>

          <button
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            className="text-[var(--text-primary)] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        inert={!isOpen}
        className={`fixed inset-0 overflow-y-auto bg-[var(--bg-primary)] z-[60] flex flex-col items-center justify-center space-y-12 transition-all duration-700 ease-in-out md:hidden ${
          isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <button
          aria-label="Close Menu"
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-[var(--text-primary)]"
        >
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
            onClick={() => {
              setInspectMode(false);
              setIsOpen(false);
            }}
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
