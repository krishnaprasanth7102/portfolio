"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

const ROTATING_TITLES = [
  "Unity & AR Developer",
  "3D & Technical Artist",
  "Game Developer",
  "Interactive Experience Creator",
];

export default function HeroSection() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setTitleIdx((i) => (i + 1) % ROTATING_TITLES.length);
        setFade(true);
      }, 300);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[#0a0a0a] overflow-hidden"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Red accent glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 bg-[#cc0000]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#cc0000]/30 bg-[#cc0000]/10 text-[#cc0000] text-xs font-semibold tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] animate-pulse" />
              Available for opportunities
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-4">
              Krishna
              <br />
              <span className="text-[#cc0000]">Prasanth S</span>
            </h1>

            <div className="h-8 mb-6 overflow-hidden">
              <p
                className="text-lg sm:text-xl text-[#a3a3a3] font-medium transition-opacity duration-300"
                style={{ opacity: fade ? 1 : 0 }}
              >
                {ROTATING_TITLES[titleIdx]}
              </p>
            </div>

            <p className="text-[#a3a3a3] text-base leading-relaxed mb-8 max-w-lg">
              {PROFILE.philosophy}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 bg-[#cc0000] hover:bg-[#e53e3e] text-white font-semibold rounded transition-colors duration-200 text-sm"
              >
                View Projects
              </a>
              <a
                href="/pdfs/krishna_prasanth_s.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="krishna_prasanth_s.pdf"
                className="px-6 py-3 border border-white/15 hover:border-[#cc0000] text-white hover:text-[#cc0000] font-semibold rounded transition-colors duration-200 text-sm"
              >
                Download CV
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-white/15 hover:border-white text-[#a3a3a3] hover:text-white font-semibold rounded transition-colors duration-200 text-sm"
              >
                Get in Touch
              </a>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:flex sm:gap-8 mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5">
              <div>
                <div className="text-2xl font-bold text-white">29+</div>
                <div className="text-xs text-[#a3a3a3] mt-0.5">3D Artworks</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">3+</div>
                <div className="text-xs text-[#a3a3a3] mt-0.5">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">6+</div>
                <div className="text-xs text-[#a3a3a3] mt-0.5">Leadership Roles</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">2+</div>
                <div className="text-xs text-[#a3a3a3] mt-0.5">Years Exp.</div>
              </div>
            </div>
          </div>

          {/* Right: photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-2 sm:-inset-4 border border-[#cc0000]/20 rounded-2xl" />
              <div className="absolute -inset-4 sm:-inset-8 border border-white/5 rounded-3xl" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src={PROFILE.avatarPhoto}
                  alt={PROFILE.name}
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 -left-2 sm:-left-4 bg-[#161616] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
                <div className="text-xs text-[#a3a3a3]">Based in</div>
                <div className="text-sm font-semibold text-white">Kerala, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-[#a3a3a3] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#cc0000] to-transparent" />
      </div>
    </section>
  );
}
