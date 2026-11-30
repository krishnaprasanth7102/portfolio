"use client";
import { SKILL_GROUPS } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">05 / Skills</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">Technical Skills</h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="bg-[#0a0a0a] border border-white/8 rounded-2xl p-6 hover:border-[#cc0000]/20 transition-colors duration-300"
            >
              {/* Group title */}
              <div className="flex items-center gap-3 mb-5">
                <span className="w-1 h-6 rounded-full bg-[#cc0000]" />
                <h3 className="text-white font-semibold text-sm">{group.title}</h3>
              </div>

              {/* Skills — plain chips, no tier badges */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1 rounded text-xs border border-white/10 text-[#a3a3a3] hover:border-[#cc0000]/30 hover:text-white transition-colors duration-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-10 bg-[#0a0a0a] border border-white/8 rounded-2xl p-6 hover:border-[#cc0000]/20 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-1 h-6 rounded-full bg-[#cc0000]" />
            <h3 className="text-white font-semibold text-sm">Soft Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Leadership",
              "Team Collaboration",
              "Project Coordination",
              "Mentoring",
              "Communication",
              "Public Speaking",
              "Creative Thinking",
              "Problem Solving",
              "Time Management",
              "Adaptability",
              "Critical Thinking",
              "Community Building",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded text-xs border border-white/10 text-[#a3a3a3] hover:border-[#cc0000]/30 hover:text-white transition-colors duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
