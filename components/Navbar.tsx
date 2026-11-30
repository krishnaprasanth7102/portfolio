"use client";
import { useState, useEffect } from "react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Unity Games", href: "#unity-projects" },
  { label: "3D Art", href: "#gallery" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="w-8 h-8 rounded bg-[#cc0000] flex items-center justify-center font-bold text-white text-sm select-none">
            KP
          </span>
          <span className="font-semibold text-white text-sm hidden sm:block tracking-wide">
            Krishna Prasanth
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#a3a3a3] hover:text-white transition-colors duration-200 font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=Project%20Inquiry%20-%20Hire%20Krishna`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-4 py-1.5 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-sm font-semibold rounded transition-colors duration-200"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded text-[#a3a3a3] hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-current mb-1.5 transition-all" style={{ transform: menuOpen ? "rotate(45deg) translate(0, 8px)" : "" }} />
          <div className="w-5 h-0.5 bg-current mb-1.5 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-current transition-all" style={{ transform: menuOpen ? "rotate(-45deg) translate(0, -8px)" : "" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-4 sm:px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#a3a3a3] hover:text-white transition-colors font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=Project%20Inquiry%20-%20Hire%20Krishna`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-4 py-2 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-sm font-semibold rounded text-center transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
