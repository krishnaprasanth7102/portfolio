"use client";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">01 / About</span>
          <h2 className="text-4xl font-bold mt-2">Hey, I&apos;m Krishna!</h2>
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
                href="/pdfs/Krishna-Prasanth-S-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-sm font-semibold rounded transition-colors duration-200"
              >
                Download Resume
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
          <div className="bg-[#111111] border border-white/8 rounded-2xl p-8">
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

            {/* Identities */}
            <div className="mb-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#a3a3a3] mb-3">I work as</div>
              <div className="space-y-2">
                {PROFILE.identities.map((id) => (
                  <div key={id} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#cc0000]" />
                    <span className="text-sm text-white">{id}</span>
                  </div>
                ))}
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
