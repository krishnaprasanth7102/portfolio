"use client";
import { useState } from "react";
import Image from "next/image";
import { ARTWORKS } from "@/data/portfolio";

type Category = "All" | "Environments" | "Lighting & Mood" | "Hard-Surface & Props" | "Surreal & Shaders";

const CATEGORIES: Category[] = [
  "All",
  "Environments",
  "Lighting & Mood",
  "Hard-Surface & Props",
  "Surreal & Shaders",
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<(typeof ARTWORKS)[0] | null>(null);

  const filtered =
    activeCategory === "All"
      ? ARTWORKS
      : ARTWORKS.filter((a) => a.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">02 / Gallery</span>
          <h2 className="text-4xl font-bold mt-2">3D Art & Renders</h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm max-w-xl mx-auto mt-4">
            Original artworks created in Blender — environments, lighting studies, props, and experimental shaders.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-colors duration-200 ${
                activeCategory === cat
                  ? "bg-[#cc0000] text-white"
                  : "text-[#a3a3a3] border border-white/10 hover:border-[#cc0000]/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((art) => (
            <button
              key={art.id}
              onClick={() => setLightbox(art)}
              className="group relative aspect-square rounded-lg overflow-hidden border border-white/5 hover:border-[#cc0000]/40 transition-colors duration-300 focus:outline-none"
            >
              <Image
                src={`/art/${art.filename}`}
                alt={art.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                <div className="text-white text-xs font-semibold leading-tight">{art.title}</div>
                <div className="text-[#cc0000] text-xs mt-0.5">{art.category}</div>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-[#a3a3a3] text-xs mt-6">
          Showing {filtered.length} of {ARTWORKS.length} artworks
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#111111] rounded-2xl overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#cc0000] transition-colors"
              onClick={() => setLightbox(null)}
            >
              ✕
            </button>

            {/* Image */}
            <div className="relative aspect-video w-full">
              <Image
                src={`/art/${lightbox.filename}`}
                alt={lightbox.title}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </div>

            {/* Info */}
            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-white font-bold text-xl">{lightbox.title}</h3>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-[#cc0000]/15 text-[#cc0000] text-xs rounded font-medium">
                    {lightbox.category}
                  </span>
                </div>
              </div>
              <p className="text-[#a3a3a3] text-sm leading-relaxed mb-4">{lightbox.description}</p>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#a3a3a3] mb-2">Process</div>
                <p className="text-[#a3a3a3] text-xs leading-relaxed">{lightbox.process}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {lightbox.software.map((s) => (
                  <span key={s} className="px-2 py-0.5 text-xs border border-white/10 text-[#a3a3a3] rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
