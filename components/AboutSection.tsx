"use client";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">01 / About</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">Hey, I&apos;m Krishna!</h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div>
            {PROFILE.aboutDescription.map((para, i) => (
              <p key={i} className="text-[#a3a3a3] text-base leading-relaxed mb-5">
                {para}
              </p>
            ))}

            {/* Interests */}
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mt-8 mb-4">
              Areas of Interest
            </h3>
            <div className="flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 text-xs border border-white/10 text-[#a3a3a3] rounded hover:border-[#cc0000]/50 hover:text-white transition-colors duration-200"
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="/pdfs/krishna_prasanth_s.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="krishna_prasanth_s.pdf"
                className="px-5 py-2.5 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-sm font-semibold rounded transition-colors duration-200 inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download Resume</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-white/15 hover:border-[#cc0000] text-[#a3a3a3] hover:text-white text-sm font-semibold rounded transition-colors duration-200"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-white/15 hover:border-[#cc0000] text-[#a3a3a3] hover:text-white text-sm font-semibold rounded transition-colors duration-200"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Profile card */}
          <div className="bg-[#111111] border border-white/8 rounded-2xl p-5 sm:p-8">
            <div className="flex items-center gap-5 mb-8 pb-8 border-b border-white/5">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#cc0000]/30 flex-shrink-0">
                <Image
                  src={PROFILE.avatarPhoto}
                  alt={PROFILE.name}
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div>
                <div className="font-bold text-white text-lg">{PROFILE.name}</div>
                <div className="text-[#cc0000] text-sm font-medium mt-0.5">Creative Technologist</div>
                <div className="text-[#a3a3a3] text-xs mt-1">{PROFILE.location}</div>
              </div>
            </div>

            {/* Quick Focus Stats */}
            <div className="mb-6 grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#161616] rounded-xl border border-white/5">
                <div className="text-[10px] uppercase font-semibold text-[#a3a3a3] tracking-wider">Primary Focus</div>
                <div className="text-sm font-bold text-white mt-0.5">Unity 6 & Game Dev</div>
              </div>
              <div className="p-3 bg-[#161616] rounded-xl border border-white/5">
                <div className="text-[10px] uppercase font-semibold text-[#a3a3a3] tracking-wider">Core Disciplines</div>
                <div className="text-sm font-bold text-white mt-0.5">AR & 3D Artwork</div>
              </div>
            </div>

            {/* Education */}
            <div className="p-4 bg-[#161616] rounded-xl border border-white/5">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#a3a3a3] mb-2">Education</div>
              <div className="text-sm font-semibold text-white">{PROFILE.education.degree}</div>
              <div className="text-xs text-[#a3a3a3] mt-1">{PROFILE.education.institution}</div>
              <div className="text-xs text-[#cc0000] mt-1 font-medium">{PROFILE.education.period}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
