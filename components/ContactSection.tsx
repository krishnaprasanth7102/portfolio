"use client";
import { useState, useRef, FormEvent } from "react";
import { PROFILE } from "@/data/portfolio";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactSection() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrorMsg("");

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok) {
        setState("success");
        formRef.current?.reset();
      } else {
        setState("error");
        setErrorMsg(json?.error || "Something went wrong. Please email me directly.");
      }
    } catch {
      setState("error");
      setErrorMsg("Network error. Please try emailing me directly.");
    }
  }

  return (
    <section id="contact" className="py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">06 / Contact</span>
          <h2 className="text-4xl font-bold mt-2">Get In Touch</h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm max-w-xl mx-auto mt-4">
            Interested in collaborating, hiring, or just saying hi? I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Let&apos;s work together</h3>
            <p className="text-[#a3a3a3] text-sm leading-relaxed mb-8">
              Whether you&apos;re looking for a creative technologist, 3D artist, game developer, or project coordinator — 
              I&apos;m open to freelance projects, full-time opportunities, and collaborative creative experiments.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 p-4 bg-[#0a0a0a] border border-white/5 rounded-xl hover:border-[#cc0000]/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#cc0000]/10 border border-[#cc0000]/20 flex items-center justify-center text-[#cc0000] flex-shrink-0">
                  @
                </div>
                <div>
                  <div className="text-xs text-[#a3a3a3]">Email</div>
                  <div className="text-sm text-white group-hover:text-[#cc0000] transition-colors">{PROFILE.email}</div>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#0a0a0a] border border-white/5 rounded-xl hover:border-[#cc0000]/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#cc0000]/10 border border-[#cc0000]/20 flex items-center justify-center text-[#cc0000] flex-shrink-0 text-xs font-bold">
                  in
                </div>
                <div>
                  <div className="text-xs text-[#a3a3a3]">LinkedIn</div>
                  <div className="text-sm text-white group-hover:text-[#cc0000] transition-colors">krishna-prasanth-s</div>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#0a0a0a] border border-white/5 rounded-xl hover:border-[#cc0000]/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#cc0000]/10 border border-[#cc0000]/20 flex items-center justify-center text-[#cc0000] flex-shrink-0 text-xs font-bold">
                  GH
                </div>
                <div>
                  <div className="text-xs text-[#a3a3a3]">GitHub</div>
                  <div className="text-sm text-white group-hover:text-[#cc0000] transition-colors">{PROFILE.githubUsername}</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-[#0a0a0a] border border-white/5 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-[#cc0000]/10 border border-[#cc0000]/20 flex items-center justify-center text-[#cc0000] flex-shrink-0 text-xs font-bold">
                  📍
                </div>
                <div>
                  <div className="text-xs text-[#a3a3a3]">Location</div>
                  <div className="text-sm text-white">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-[#0a0a0a] border border-white/8 rounded-2xl p-8">
            {state === "success" ? (
              <div className="text-center py-12">
                <div className="w-14 h-14 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-400 text-xl">✓</span>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Message Sent!</h3>
                <p className="text-[#a3a3a3] text-sm">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  onClick={() => setState("idle")}
                  className="mt-6 px-5 py-2 bg-[#cc0000] hover:bg-[#e53e3e] text-white text-sm font-semibold rounded transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#a3a3a3] mb-1.5">Name *</label>
                    <input
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 bg-[#111111] border border-white/8 rounded-lg text-sm text-white placeholder-white/20 focus:border-[#cc0000]/50 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#a3a3a3] mb-1.5">Email *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 bg-[#111111] border border-white/8 rounded-lg text-sm text-white placeholder-white/20 focus:border-[#cc0000]/50 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#a3a3a3] mb-1.5">Subject</label>
                  <input
                    name="subject"
                    placeholder="What's this about?"
                    className="w-full px-4 py-2.5 bg-[#111111] border border-white/8 rounded-lg text-sm text-white placeholder-white/20 focus:border-[#cc0000]/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#a3a3a3] mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-4 py-2.5 bg-[#111111] border border-white/8 rounded-lg text-sm text-white placeholder-white/20 focus:border-[#cc0000]/50 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {state === "error" && (
                  <div className="p-3 bg-[#cc0000]/10 border border-[#cc0000]/20 rounded-lg text-xs text-[#cc0000]">
                    {errorMsg}
                    <span className="ml-2">
                      Or email directly:{" "}
                      <a href={`mailto:${PROFILE.email}`} className="underline">
                        {PROFILE.email}
                      </a>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="w-full py-3 bg-[#cc0000] hover:bg-[#e53e3e] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200 text-sm"
                >
                  {state === "sending" ? "Sending..." : "Send Message"}
                </button>

                <p className="text-xs text-[#a3a3a3] text-center">
                  Or email me directly at{" "}
                  <a href={`mailto:${PROFILE.email}`} className="text-[#cc0000] hover:underline">
                    {PROFILE.email}
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
