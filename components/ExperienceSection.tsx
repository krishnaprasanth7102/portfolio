"use client";
import { EXPERIENCES, LEADERSHIP_ROLES, CREDENTIAL_DOCS } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">06 / Experience</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">Experience & Leadership</h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm max-w-xl mx-auto mt-4">
            Beyond creating — organizing, connecting & building.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Work Experience timeline */}
          <div className="min-w-0">
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-8 flex items-center gap-3">
              <span className="w-1 h-5 rounded-full bg-[#cc0000]" />
              Work & Internships
            </h3>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-3 top-0 bottom-0 w-px bg-white/8" />

              <div className="space-y-8">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="relative pl-8 sm:pl-10">
                    {/* Dot */}
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full border border-[#cc0000]/40 bg-[#111111] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#cc0000]" />
                    </div>

                    <div className="bg-[#111111] border border-white/5 rounded-xl p-4 sm:p-5 hover:border-[#cc0000]/20 transition-colors duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div className="min-w-0">
                          <div className="font-semibold text-white text-sm">{exp.role}</div>
                          <div className="text-[#cc0000] text-xs font-medium">{exp.organization}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs text-[#a3a3a3]">{exp.period}</span>
                          <span className={`px-2 py-0.5 text-xs rounded font-medium ${
                            exp.type === "Internship"
                              ? "bg-[#cc0000]/15 text-[#cc0000]"
                              : exp.type === "Mentorship"
                              ? "bg-white/5 text-[#a3a3a3]"
                              : "bg-white/5 text-[#a3a3a3]"
                          }`}>
                            {exp.type}
                          </span>
                        </div>
                      </div>
                      <ul className="space-y-1 mt-3">
                        {exp.highlights.slice(0, 3).map((h, hi) => (
                          <li key={hi} className="flex items-start gap-2 text-xs text-[#a3a3a3]">
                            <span className="w-1 h-1 mt-1.5 rounded-full bg-[#cc0000]/60 flex-shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      {exp.certificateFile && (
                        <a
                          href={exp.certificateFile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-3 text-xs text-[#cc0000] hover:text-white transition-colors"
                        >
                          View Certificate →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leadership roles */}
          <div className="min-w-0">
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-8 flex items-center gap-3">
              <span className="w-1 h-5 rounded-full bg-[#cc0000]" />
              Community & Leadership
            </h3>
            <div className="space-y-4">
              {LEADERSHIP_ROLES.map((role, i) => (
                <div
                  key={i}
                  className="bg-[#111111] border border-white/5 rounded-xl p-5 hover:border-[#cc0000]/20 transition-colors duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#cc0000]/10 border border-[#cc0000]/20 flex items-center justify-center text-[#cc0000] text-xs font-bold flex-shrink-0">
                      {role.organization.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-white text-sm">{role.role}</div>
                      <div className="text-[#cc0000] text-xs font-medium">{role.organization}</div>
                      <div className="text-[#a3a3a3] text-xs mt-2 leading-relaxed">{role.focus}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials */}
            <div className="mt-10">
              <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-6 flex items-center gap-3">
                <span className="w-1 h-5 rounded-full bg-[#cc0000]" />
                Certificates
              </h3>
              <div className="space-y-3">
                {CREDENTIAL_DOCS.map((doc, i) => (
                  <a
                    key={i}
                    href={doc.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-4 bg-[#111111] border border-white/5 rounded-xl hover:border-[#cc0000]/30 hover:bg-[#161616] transition-all duration-300 group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white group-hover:text-[#cc0000] transition-colors truncate">
                        {doc.title}
                      </div>
                      <div className="text-xs text-[#a3a3a3] mt-0.5">{doc.issuer} · {doc.period}</div>
                    </div>
                    <span className="text-[#cc0000] text-xs flex-shrink-0 font-medium">PDF →</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
