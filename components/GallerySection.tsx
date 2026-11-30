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

  const filtered =
    activeCategory === "All"
      ? ARTWORKS
      : ARTWORKS.filter((a) => a.category === activeCategory);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">03 / 3D Art Gallery</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">3D Art &amp; Renders</h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm max-w-xl mx-auto mt-4">
            Original artworks created in Blender — environments, lighting studies, props, and experimental shaders.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10">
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

        {/* Grid — Instagram Stories ratio 9:16 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {filtered.map((art) => (
            <div
              key={art.id}
              className="relative rounded-lg overflow-hidden border border-white/5"
              style={{ aspectRatio: "9 / 16" }}
            >
              <Image
                src={`/art/${art.filename}`}
                alt={art.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
            </div>
          ))}
        </div>

        <p className="text-center text-[#a3a3a3] text-xs mt-6">
          {filtered.length} artworks
        </p>
      </div>
    </section>
  );
}
