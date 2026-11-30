"use client";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo / name */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded bg-[#cc0000] flex items-center justify-center font-bold text-white text-sm select-none">
              KP
            </span>
            <span className="text-sm text-[#a3a3a3]">Krishna Prasanth S</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#a3a3a3] hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#a3a3a3] hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-xs text-[#a3a3a3] hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href="/pdfs/Krishna-Prasanth-S-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#cc0000] hover:text-[#e53e3e] transition-colors font-medium"
            >
              Resume
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs text-[#a3a3a3] hover:text-[#cc0000] transition-colors flex items-center gap-1.5"
          >
            Back to top ↑
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-[#a3a3a3]">
            © {year} Krishna Prasanth S · Thiruvananthapuram, Kerala, India
          </p>
          <p className="text-xs text-white/15 mt-1">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
