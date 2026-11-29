"use client";

import { useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";

interface ScreenshotItem {
  src: string;
  title: string;
  caption: string;
  tag: string;
}

const HAUNTED_HOUSE_IMAGES: ScreenshotItem[] = [
  {
    src: "/projects/haunted-house-2.jpg",
    title: "Enemy Sentry FOV Alert Cone",
    caption:
      "Gargoyle sentry casting a dynamic red line-of-sight alert cone across the runner carpet. Stepping into the cone triggers sentry awareness.",
    tag: "Gameplay Mechanics",
  },
  {
    src: "/projects/haunted-house-1.jpg",
    title: "Atmospheric Hallway & Character",
    caption:
      "Isometric camera perspective of the protagonist navigating the haunted mansion with candlelit point lights and vintage wallpaper.",
    tag: "Environment & Lighting",
  },
  {
    src: "/projects/haunted-house-3.jpg",
    title: "Stealth Evasion & Pathing",
    caption:
      "Sneaking behind the sentry statue's detection radius along the wall to avoid triggering the alert state.",
    tag: "Stealth AI",
  },
  {
    src: "/projects/haunted-house-editor-1.jpg",
    title: "Unity 6 Editor: Level Layout & Logic",
    caption:
      "Complete level architecture in Unity 6 Scene view showing BoxColliders, Triggers, Game Ending logic, and FaderCanvas integration.",
    tag: "Unity 6 Editor",
  },
  {
    src: "/projects/haunted-house-editor-2.jpg",
    title: "Unity 6 Asset Pipeline & Architecture",
    caption:
      "Project structure for _3DStealthGame showing Art, Animation, Audio, Materials, Models, PostProcessing, Shaders, and Textures.",
    tag: "Asset Pipeline",
  },
];

export default function UnityProjectsSection() {
  const [activeHauntedImg, setActiveHauntedImg] = useState<number>(0);
  const [modalImage, setModalImage] = useState<ScreenshotItem | null>(null);

  const charizardScreenshot: ScreenshotItem = {
    src: "/projects/charizard-ar.jpg",
    title: "Unity 6 Android Editor: Charizard AR",
    caption:
      "Android Unity 6 setup displaying Charizard 3D model, XR Origin, AR Session, and Animator state machine (FlyParam: Entry -> Hover -> Jump).",
    tag: "Unity 6 / Mobile AR",
  };

  const carSceneScreenshot: ScreenshotItem = {
    src: "/projects/car-scene.jpg",
    title: "Unity 6 Editor: Vehicle Physics Prototype",
    caption:
      "Prototype 1 setup showing Rigidbody vehicle, Player Controller script (Speed: 12.98, Turn Speed: 7.94), obstacle course, and roadway scene.",
    tag: "Unity 6 / Physics",
  };

  return (
    <section id="unity-projects" className="py-24 bg-[#0a0a0a] border-t border-white/5 relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#cc0000]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cc0000]/10 border border-[#cc0000]/25 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">
              02 / Unity & Game Development
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
            Featured Unity 3D & AR Projects
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm md:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Gameplay engineering, custom C# mechanics, mobile augmented reality, and physics
            simulations built in Unity 6 with in-editor and live gameplay captures.
          </p>
        </div>

        {/* PROJECT 1: HAUNTED HOUSE (MAIN FEATURED SPOTLIGHT) */}
        <div className="mb-16 bg-[#111111] border border-white/10 rounded-3xl overflow-hidden hover:border-[#cc0000]/40 transition-all duration-300 shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Left Column: Interactive Image Gallery */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-black/40 border-b lg:border-b-0 lg:border-r border-white/5">
              <div>
                {/* Main active image view */}
                <div
                  onClick={() => setModalImage(HAUNTED_HOUSE_IMAGES[activeHauntedImg])}
                  className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 group cursor-pointer bg-[#0e0e0e]"
                >
                  <Image
                    src={HAUNTED_HOUSE_IMAGES[activeHauntedImg].src}
                    alt={HAUNTED_HOUSE_IMAGES[activeHauntedImg].title}
                    fill
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  {/* Overlay badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000]" />
                    {HAUNTED_HOUSE_IMAGES[activeHauntedImg].tag}
                  </div>
                  {/* Click to expand pill */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-xs text-white/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                    Click to inspect full screenshot
                  </div>
                </div>

                {/* Caption */}
                <div className="mt-3 px-1">
                  <div className="text-white text-sm font-semibold">
                    {HAUNTED_HOUSE_IMAGES[activeHauntedImg].title}
                  </div>
                  <div className="text-[#a3a3a3] text-xs mt-0.5 leading-relaxed">
                    {HAUNTED_HOUSE_IMAGES[activeHauntedImg].caption}
                  </div>
                </div>
              </div>

              {/* Thumbnails selector */}
              <div className="mt-5 pt-4 border-t border-white/5">
                <div className="text-[11px] uppercase font-semibold text-[#737373] tracking-wider mb-2">
                  Select Screenshot ({activeHauntedImg + 1} of {HAUNTED_HOUSE_IMAGES.length})
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {HAUNTED_HOUSE_IMAGES.map((img, idx) => (
                    <button
                      key={img.src}
                      onClick={() => setActiveHauntedImg(idx)}
                      className={`relative aspect-video rounded-lg overflow-hidden border transition-all duration-200 cursor-pointer ${
                        activeHauntedImg === idx
                          ? "border-[#cc0000] ring-2 ring-[#cc0000]/40 scale-105"
                          : "border-white/10 opacity-60 hover:opacity-100 hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={img.title}
                        fill
                        className="object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Project Details & Tech Architecture */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#cc0000]/15 text-[#cc0000] border border-[#cc0000]/25">
                    Unity 6 Stealth Game
                  </span>
                  <span className="text-xs font-mono text-[#737373]">Single-player 3D</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Haunted House: 3D Stealth Thriller
                </h3>

                <p className="text-[#d4d4d4] text-sm leading-relaxed mb-6">
                  An isometric 3D stealth experience developed in Unity 6. The player controls a
                  protagonist navigating through a dark, gothic mansion while evading stone gargoyle
                  sentries equipped with dynamic field-of-view alert cones and trigger-based detection.
                </p>

                {/* Key Technical Features */}
                <div className="space-y-3 mb-6">
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#a3a3a3]">
                    Technical Implementation
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2.5 text-xs text-[#d4d4d4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] mt-1.5 flex-shrink-0" />
                      <span>
                        <strong className="text-white">Field of View (FOV) Alert Cones:</strong> Dynamic red
                        vision cones projected onto floor meshes, calculating line-of-sight sentry detection.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs text-[#d4d4d4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] mt-1.5 flex-shrink-0" />
                      <span>
                        <strong className="text-white">Level Architecture & Triggers:</strong> BoxCollider
                        detection volumes triggering UI screen fader canvases, escape conditions, and game ending scripts.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs text-[#d4d4d4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] mt-1.5 flex-shrink-0" />
                      <span>
                        <strong className="text-white">Atmospheric Lighting & Audio:</strong> Baked point
                        light sources, candle sconce highlights, and directional 3D spatial sound cues.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {[
                    "Unity 6",
                    "C#",
                    "Stealth AI",
                    "Vision Cone FOV",
                    "BoxColliders",
                    "Spatial Audio",
                    "FaderCanvas",
                    "Isometric Camera",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs border border-white/10 text-[#a3a3a3] rounded-md bg-white/[0.02]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-3">
                <a
                  href={`https://github.com/${PROFILE.githubUsername}/3DStealthGame`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-[0_0_15px_rgba(204,0,0,0.3)]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  <span>View Repository</span>
                </a>
                <button
                  onClick={() => setModalImage(HAUNTED_HOUSE_IMAGES[activeHauntedImg])}
                  className="px-4 py-2.5 border border-white/10 hover:border-white/30 text-[#a3a3a3] hover:text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Inspect Screenshots
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2-COLUMN GRID: CHARIZARD AR & CAR SCENE */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* PROJECT 2: CHARIZARD AR */}
          <div className="bg-[#111111] border border-white/10 rounded-3xl overflow-hidden hover:border-[#cc0000]/40 transition-all duration-300 flex flex-col justify-between shadow-xl">
            <div>
              {/* Image Preview */}
              <div
                onClick={() => setModalImage(charizardScreenshot)}
                className="relative aspect-video w-full overflow-hidden border-b border-white/10 group cursor-pointer bg-[#0e0e0e]"
              >
                <Image
                  src={charizardScreenshot.src}
                  alt={charizardScreenshot.title}
                  fill
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff9248]" />
                  Unity 6 Android Editor
                </div>
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-xs text-white/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                  Click to inspect Unity 6 setup
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#ff9248]/15 text-[#ff9248] border border-[#ff9248]/25">
                    AR Foundation & XR
                  </span>
                  <span className="text-xs font-mono text-[#737373]">Mobile AR</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Charizard AR: Spatial Image Tracking
                </h3>

                <p className="text-[#d4d4d4] text-sm leading-relaxed mb-5">
                  Mobile Augmented Reality application targeting Android built with Unity 6 and AR
                  Foundation. Detects real-world image target markers via camera feed and anchors an
                  animated 3D Charizard model with touch controls and flight animation states.
                </p>

                {/* Technical Highlights */}
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9248] mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">XR Origin & AR Session:</strong> Camera tracking,
                      image library recognition, and physical surface placement.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9248] mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Animator State Machine:</strong> Dynamic transitions
                      between Entry, Hover, and Jump states controlled via C# script parameters.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9248] mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Android Build Optimization:</strong> High-performance
                      3D model rendering tuned for mobile GPU memory.
                    </span>
                  </li>
                </ul>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {["Unity 6", "C#", "AR Foundation", "XR Origin", "Image Tracking", "3D Rigging"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs border border-white/10 text-[#a3a3a3] rounded-md bg-white/[0.02]"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-6 sm:p-8 pt-0 border-t border-white/5 mt-auto">
              <a
                href="https://github.com/krishnaprasanth7102/CharizardAR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#161616] hover:bg-[#cc0000] text-white text-xs font-semibold rounded-xl border border-white/10 hover:border-[#cc0000] transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                <span>View Repository on GitHub</span>
              </a>
            </div>
          </div>

          {/* PROJECT 3: CAR SCENE */}
          <div className="bg-[#111111] border border-white/10 rounded-3xl overflow-hidden hover:border-[#cc0000]/40 transition-all duration-300 flex flex-col justify-between shadow-xl">
            <div>
              {/* Image Preview */}
              <div
                onClick={() => setModalImage(carSceneScreenshot)}
                className="relative aspect-video w-full overflow-hidden border-b border-white/10 group cursor-pointer bg-[#0e0e0e]"
              >
                <Image
                  src={carSceneScreenshot.src}
                  alt={carSceneScreenshot.title}
                  fill
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
                  Unity 6 Physics Setup
                </div>
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-xs text-white/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                  Click to inspect Unity 6 setup
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#22d3ee]/15 text-[#22d3ee] border border-[#22d3ee]/25">
                    Rigidbody Mechanics
                  </span>
                  <span className="text-xs font-mono text-[#737373]">Vehicle Physics</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Car Scene: Physics Vehicle Prototype
                </h3>

                <p className="text-[#d4d4d4] text-sm leading-relaxed mb-5">
                  3D driving simulation and vehicle mechanics prototype built in Unity 6. Implements
                  physics-driven vehicle acceleration, steering torque, collision responses against
                  roadway obstacle barrels, and responsive input handling.
                </p>

                {/* Technical Highlights */}
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Player Controller Script:</strong> Configurable C#
                      physics parameters with Speed (12.98) and Turn Speed (7.94).
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Rigidbody & Collision:</strong> Realistic inertia,
                      friction coefficients, and kinetic collision response on roadway obstacles.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Modular Track Design:</strong> Modular asphalt road,
                      obstacle barrels, and panoramic mountain skybox environment.
                    </span>
                  </li>
                </ul>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {["Unity 6", "C#", "Rigidbody Physics", "New Input System", "Obstacle Course"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs border border-white/10 text-[#a3a3a3] rounded-md bg-white/[0.02]"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-6 sm:p-8 pt-0 border-t border-white/5 mt-auto">
              <a
                href={`https://github.com/${PROFILE.githubUsername}/Prototype-1`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#161616] hover:bg-[#cc0000] text-white text-xs font-semibold rounded-xl border border-white/10 hover:border-[#cc0000] transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                <span>View Repository on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#111111] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 px-6 border-b border-white/10 bg-black/40">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#cc0000]" />
                <span className="text-sm font-bold text-white">{modalImage.title}</span>
                <span className="text-xs text-[#737373] hidden sm:inline">• {modalImage.tag}</span>
              </div>
              <button
                onClick={() => setModalImage(null)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-[#a3a3a3] hover:text-white flex items-center justify-center transition-colors text-sm"
              >
                ✕
              </button>
            </div>

            {/* Modal Image View */}
            <div className="relative aspect-video w-full bg-black">
              <Image
                src={modalImage.src}
                alt={modalImage.title}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Modal Footer Caption */}
            <div className="p-4 px-6 border-t border-white/10 bg-black/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <p className="text-xs sm:text-sm text-[#d4d4d4] leading-relaxed">
                {modalImage.caption}
              </p>
              <button
                onClick={() => setModalImage(null)}
                className="px-4 py-1.5 rounded-lg bg-[#cc0000] text-white text-xs font-semibold hover:bg-[#e53e3e] transition-colors flex-shrink-0"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
