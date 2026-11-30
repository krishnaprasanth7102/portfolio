"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const subject = "Portfolio Inquiry - Let's Connect";
  const body = "Hi Krishna,\n\nI came across your portfolio and would like to get in touch regarding ...";

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#111111] border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#cc0000]/10 border border-[#cc0000]/20 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">
              07 / Contact
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
            Get In Touch
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm md:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            Interested in collaboration, Unity game development, 3D artwork, or full-time opportunities?
            Click below to instantly start an email or connect on social platforms.
          </p>
        </div>

        {/* Contact Methods Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Direct Email Card */}
          <div className="group p-6 bg-[#0a0a0a] border border-white/8 rounded-2xl hover:border-[#cc0000]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,0,0,0.1)] flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#cc0000]/10 border border-[#cc0000]/25 flex items-center justify-center text-[#cc0000] group-hover:bg-[#cc0000] group-hover:text-white transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/5 hover:bg-white/10 text-[#a3a3a3] hover:text-white border border-white/10 transition-colors cursor-pointer"
                  title="Copy email address"
                >
                  {copied ? "Copied! ✓" : "Copy Email"}
                </button>
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-[#737373] mb-1">
                Direct Email
              </div>
              <div className="text-white font-bold text-base group-hover:text-[#cc0000] transition-colors truncate">
                {PROFILE.email}
              </div>
              <p className="text-xs text-[#a3a3a3] mt-2 leading-relaxed">
                Click to open an instant email composer in Gmail or your desktop mail app.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-2">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between text-xs text-[#cc0000] font-semibold hover:text-white transition-colors"
              >
                <span>Start Email in Gmail</span>
                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href={mailtoUrl}
                className="text-[11px] text-[#737373] hover:text-[#a3a3a3] transition-colors"
              >
                or open in Default Mail App (mailto)
              </a>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-[#0a0a0a] border border-white/8 rounded-2xl hover:border-[#cc0000]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,0,0,0.1)] flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#cc0000]/10 border border-[#cc0000]/25 flex items-center justify-center text-[#cc0000] mb-5 group-hover:bg-[#cc0000] group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737373] mb-1">
                LinkedIn
              </div>
              <div className="text-white font-bold text-base group-hover:text-[#cc0000] transition-colors truncate">
                krishna-prasanth-s
              </div>
              <p className="text-xs text-[#a3a3a3] mt-2 leading-relaxed">
                Connect professionally, discuss career opportunities, and view work updates.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#cc0000] font-semibold">
              <span>View Profile</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </a>

          {/* GitHub Card */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-[#0a0a0a] border border-white/8 rounded-2xl hover:border-[#cc0000]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,0,0,0.1)] flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#cc0000]/10 border border-[#cc0000]/25 flex items-center justify-center text-[#cc0000] mb-5 group-hover:bg-[#cc0000] group-hover:text-white transition-all duration-300">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737373] mb-1">
                GitHub
              </div>
              <div className="text-white font-bold text-base group-hover:text-[#cc0000] transition-colors truncate font-mono">
                @{PROFILE.githubUsername}
              </div>
              <p className="text-xs text-[#a3a3a3] mt-2 leading-relaxed">
                Explore open source repositories, Unity codebases, and web applications.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#cc0000] font-semibold">
              <span>View GitHub</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </a>
        </div>

        {/* Location & Direct CTA Banner */}
        <div className="p-5 sm:p-8 lg:p-10 bg-[#0a0a0a] border border-white/8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl flex-shrink-0">
              📍
            </div>
            <div>
              <div className="text-xs text-[#a3a3a3]">Based in</div>
              <div className="text-base font-bold text-white">{PROFILE.location}</div>
              <div className="text-xs text-[#cc0000] font-medium mt-0.5">
                ● Open to Remote & On-Site Opportunities
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Direct Email Compose Button */}
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-[0_0_20px_rgba(204,0,0,0.3)] text-center cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Email Me Directly</span>
            </a>

            {/* Direct Resume Download Link */}
            <a
              href="/pdfs/krishna_prasanth_s.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="krishna_prasanth_s.pdf"
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/15 hover:border-white/30 text-white text-sm font-semibold rounded-xl transition-colors text-center cursor-pointer bg-white/5 hover:bg-white/10"
            >
              <svg className="w-4 h-4 text-[#cc0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
