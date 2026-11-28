"use client";
import { PROJECTS } from "@/data/portfolio";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">03 / Projects</span>
          <h2 className="text-4xl font-bold mt-2">Featured Projects</h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm max-w-xl mx-auto mt-4">
            A selection of projects spanning game development, AR, AI-powered platforms, and browser tooling.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className="group bg-[#111111] border border-white/8 rounded-2xl overflow-hidden hover:border-[#cc0000]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,0,0,0.08)] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 pb-4 border-b border-white/5">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl font-bold text-white/5 select-none">0{i + 1}</span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded font-semibold ${
                      project.status === "Completed"
                        ? "bg-green-500/15 text-green-400"
                        : "bg-[#cc0000]/15 text-[#cc0000]"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="text-white font-bold text-xl mb-1">{project.name}</h3>
                <div className="text-[#cc0000] text-xs font-medium">{project.category}</div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[#a3a3a3] text-sm leading-relaxed mb-5">{project.summary}</p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-6 flex-1">
                  {project.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-[#a3a3a3]">
                      <span className="w-1 h-1 mt-1.5 rounded-full bg-[#cc0000] flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs border border-white/8 text-[#a3a3a3] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#cc0000] hover:text-white transition-colors duration-200 group-hover:underline"
                >
                  View on GitHub
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="group-hover:translate-x-0.5 transition-transform"
                  >
                    <path d="M2.5 7H11.5M11.5 7L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional categories note */}
        <div className="mt-10 p-6 bg-[#111111] border border-white/5 rounded-2xl">
          <h3 className="text-white font-semibold mb-3">Also working on...</h3>
          <div className="flex flex-wrap gap-2">
            {["Blender Experiments", "Environment Art", "Unity Experiments", "3D Asset Creation", "AR/VR Experiments", "Creative Technology"].map((cat) => (
              <span
                key={cat}
                className="px-3 py-1 text-xs border border-white/10 text-[#a3a3a3] rounded hover:border-[#cc0000]/30 hover:text-white transition-colors duration-200"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
