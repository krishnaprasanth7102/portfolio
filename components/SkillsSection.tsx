"use client";
import { SKILL_GROUPS } from "@/data/portfolio";

const TIER_STYLE: Record<string, string> = {
  Production: "bg-[#cc0000]/15 text-[#cc0000] border-[#cc0000]/20",
  Applied: "bg-white/5 text-white border-white/10",
  Exploring: "bg-white/3 text-[#a3a3a3] border-white/5",
};

const TIER_DOT: Record<string, string> = {
  Production: "bg-[#cc0000]",
  Applied: "bg-white/60",
  Exploring: "bg-white/20",
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">04 / Skills</span>
          <h2 className="text-4xl font-bold mt-2">Technical Skills</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {Object.entries(TIER_DOT).map(([tier, dotClass]) => (
            <div key={tier} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${dotClass}`} />
              <span className="text-xs text-[#a3a3a3]">{tier}</span>
            </div>
          ))}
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

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs border font-medium transition-colors duration-200 ${TIER_STYLE[skill.tier]}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${TIER_DOT[skill.tier]}`} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
