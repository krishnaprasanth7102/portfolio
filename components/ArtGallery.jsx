"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

const artImages = [
  "Screenshot 2026-05-18 222026.png",
  "Screenshot 2026-05-18 222240.png",
  "Screenshot 2026-05-18 222251.png",
  "Screenshot 2026-05-18 222337.png",
  "Screenshot 2026-05-18 222348.png",
  "Screenshot 2026-05-18 222527.png",
  "Screenshot 2026-05-18 222539.png",
  "Screenshot 2026-05-18 222555.png",
  "Screenshot 2026-05-18 222609.png",
  "Screenshot 2026-05-18 222627.png",
  "Screenshot 2026-05-18 222756.png",
  "Screenshot 2026-05-18 222829.png",
  "Screenshot 2026-05-18 222837.png",
  "Screenshot 2026-05-18 222854.png",
];

const imageReveal = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

function ArtImageCard({ src, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, rootMargin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={imageReveal}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0c1823] shadow-lg transition-colors duration-300 hover:border-[#7be7ff]/50"
    >
      <div className="relative aspect-[9/16] overflow-hidden">
        <Image
          fill
          src={encodeURI(`/art/${src}`)}
          alt={`Blender environment project view ${index + 1}`}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7be7ff] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  );
}

export default function ArtGallery() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {artImages.map((image, index) => (
        <ArtImageCard key={image} src={image} index={index} />
      ))}
    </div>
  );
}
