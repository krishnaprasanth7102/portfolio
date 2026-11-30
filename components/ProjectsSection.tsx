"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export interface DisplayRepo {
  id: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  repoName: string;
  githubUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string | null;
  featured: boolean;
  image?: string;
  domain: "unity" | "web" | "tool";
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "C#": "#178600",
  Python: "#3572A5",
  Unity: "#22d3ee",
  React: "#61dafb",
  Other: "#8b949e",
};

function getInitialRepos(): DisplayRepo[] {
  return PROJECTS.map((p, idx) => {
    const isUnity = p.technologies.some((t) => t.includes("Unity") || t.includes("C#") || t.includes("AR"));
    const isTool = p.category.includes("Extension") || p.category.includes("NLP");
    const domain: "unity" | "web" | "tool" = isUnity ? "unity" : isTool ? "tool" : "web";

    return {
      id: p.id,
      name: p.name,
      category: p.category,
      status: p.status,
      summary: p.summary,
      highlights: p.highlights,
      technologies: p.technologies,
      repoName: p.repoName,
      githubUrl: p.githubUrl,
      language: isUnity ? "C#" : p.technologies.includes("TypeScript") ? "TypeScript" : "JavaScript",
      stars: idx === 0 ? 3 : idx === 3 ? 2 : 1,
      forks: 0,
      updatedAt: null,
      featured: true,
      image: p.image,
      domain,
    };
  });
}

const INITIAL_BATCH_SIZE = 6;
const BATCH_INCREMENT = 6;

export default function ProjectsSection() {
  const [repos, setRepos] = useState<DisplayRepo[]>(getInitialRepos);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH_SIZE);

  // Sync with live GitHub API
  useEffect(() => {
    let isMounted = true;
    async function fetchGitHubData() {
      setLoading(true);
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();

        if (isMounted && data.repos && Array.isArray(data.repos) && data.repos.length > 0) {
          setIsLive(Boolean(data.isLive));

          // Merge live stats (stars, forks, updated_at) into our 8 curated projects
          setRepos((prev) =>
            prev.map((project) => {
              const liveMatch = data.repos.find(
                (r: { name: string }) =>
                  r.name.toLowerCase() === project.repoName.toLowerCase() ||
                  r.name.toLowerCase() === project.name.toLowerCase()
              );

              if (liveMatch) {
                return {
                  ...project,
                  stars: liveMatch.stargazers_count ?? project.stars,
                  forks: liveMatch.forks_count ?? project.forks,
                  updatedAt: liveMatch.updated_at,
                };
              }
              return project;
            })
          );
        }
      } catch (err) {
        console.warn("Could not fetch live GitHub updates, using curated projects:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchGitHubData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter & Search
  const filteredRepos = useMemo(() => {
    return repos.filter((r) => {
      // Filter tab
      if (selectedFilter === "unity" && r.domain !== "unity") return false;
      if (selectedFilter === "web" && r.domain !== "web") return false;
      if (selectedFilter === "tool" && r.domain !== "tool") return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = r.name.toLowerCase().includes(query);
        const matchesRepo = r.repoName.toLowerCase().includes(query);
        const matchesSummary = r.summary.toLowerCase().includes(query);
        const matchesTech = r.technologies.some((t) => t.toLowerCase().includes(query));
        return matchesName || matchesRepo || matchesSummary || matchesTech;
      }

      return true;
    });
  }, [repos, selectedFilter, searchQuery]);

  // Slice for "Load More"
  const visibleRepos = useMemo(() => {
    return filteredRepos.slice(0, visibleCount);
  }, [filteredRepos, visibleCount]);

  const hasMore = visibleCount < filteredRepos.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + BATCH_INCREMENT);
  };

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
    setVisibleCount(INITIAL_BATCH_SIZE);
  };

  const formatUpdateDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    } catch {
      return null;
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-24 bg-[#0a0a0a] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#cc0000]/10 border border-[#cc0000]/20 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#cc0000]">
              04 / Featured Projects & Repos
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
            Featured Projects & GitHub Repos
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-[#a3a3a3] text-sm md:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Curated selection of open-source builds, Unity games, AR experiences, and web platforms
            directly linked with GitHub source repositories.
          </p>

          {/* GitHub status bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 hover:border-[#cc0000]/50 hover:text-white text-[#a3a3a3] transition-all duration-200 group"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <span className="font-mono text-white/90">@{PROFILE.githubUsername}</span>
              <span className="text-[#a3a3a3]">•</span>
              <span className="text-white/80 font-medium">{repos.length} Featured Repositories</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 14 14"
                fill="none"
                className="text-[#cc0000] group-hover:translate-x-0.5 transition-transform"
              >
                <path d="M2.5 7H11.5M11.5 7L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#a3a3a3] animate-pulse">
                <svg className="animate-spin w-3 h-3 text-[#cc0000]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Syncing GitHub...
              </span>
            ) : isLive ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live GitHub Sync Active
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#a3a3a3]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000]" />
                Curated GitHub Repositories
              </span>
            )}
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="mb-8 sm:mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 bg-[#111111]/80 backdrop-blur-sm p-3 rounded-2xl border border-white/8">
          {/* Domain Tabs */}
          <div className="flex min-w-0 max-w-full items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => handleFilterChange("all")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedFilter === "all"
                  ? "bg-[#cc0000] text-white shadow-[0_0_15px_rgba(204,0,0,0.3)]"
                  : "bg-white/5 text-[#a3a3a3] hover:text-white hover:bg-white/10"
              }`}
            >
              All Projects ({repos.length})
            </button>
            <button
              onClick={() => handleFilterChange("unity")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === "unity"
                  ? "bg-[#cc0000] text-white shadow-[0_0_15px_rgba(204,0,0,0.3)]"
                  : "bg-white/5 text-[#a3a3a3] hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#22d3ee]" />
              Unity Games & AR ({repos.filter((r) => r.domain === "unity").length})
            </button>
            <button
              onClick={() => handleFilterChange("web")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === "web"
                  ? "bg-[#cc0000] text-white shadow-[0_0_15px_rgba(204,0,0,0.3)]"
                  : "bg-white/5 text-[#a3a3a3] hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#3178c6]" />
              Web & AI Platforms ({repos.filter((r) => r.domain === "web").length})
            </button>
            <button
              onClick={() => handleFilterChange("tool")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === "tool"
                  ? "bg-[#cc0000] text-white shadow-[0_0_15px_rgba(204,0,0,0.3)]"
                  : "bg-white/5 text-[#a3a3a3] hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#f1e05a]" />
              Tools & Extensions ({repos.filter((r) => r.domain === "tool").length})
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full min-w-0 md:w-60 md:min-w-[240px] md:flex-none">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#a3a3a3]">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(INITIAL_BATCH_SIZE);
              }}
              placeholder="Search projects or tech..."
              className="w-full pl-9 pr-8 py-1.5 bg-[#0a0a0a] border border-white/10 rounded-lg text-xs text-white placeholder-[#737373] focus:outline-none focus:border-[#cc0000] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-[#737373] hover:text-white text-xs cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Empty state if search returned no results */}
        {filteredRepos.length === 0 && (
          <div className="text-center py-16 bg-[#111111] rounded-2xl border border-white/5 p-8">
            <svg
              className="w-12 h-12 mx-auto text-[#737373] mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-white font-medium text-base mb-1">No projects found</p>
            <p className="text-[#a3a3a3] text-xs max-w-sm mx-auto mb-4">
              No projects match &ldquo;{searchQuery}&rdquo;. Try another search or reset filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedFilter("all");
              }}
              className="px-4 py-1.5 bg-[#cc0000] text-white text-xs font-semibold rounded-lg hover:bg-[#e53e3e] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRepos.map((project, i) => {
            const langColor = project.language ? LANGUAGE_COLORS[project.language] || "#a3a3a3" : null;
            const updatedDate = formatUpdateDate(project.updatedAt);

            return (
              <div
                key={project.id}
                className="group bg-[#111111] border border-white/8 rounded-2xl overflow-hidden hover:border-[#cc0000]/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,0,0,0.1)] flex flex-col relative"
              >
                {/* Optional Image Banner for visual projects */}
                {project.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/5 bg-[#0e0e0e]">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-black/80 backdrop-blur-md border border-white/10 text-white">
                      {project.domain === "unity" ? "Unity 6 Build" : "Project Preview"}
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="p-6 pb-4 border-b border-white/5 relative">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl font-extrabold text-white/5 group-hover:text-white/10 select-none transition-colors">
                      {i + 1 < 10 ? `0${i + 1}` : i + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.language && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium bg-white/5 text-[#d4d4d4] border border-white/5">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: langColor || "#a3a3a3" }}
                          />
                          {project.language}
                        </span>
                      )}
                      <span className="px-2 py-0.5 text-xs rounded font-semibold bg-[#cc0000]/15 text-[#cc0000] border border-[#cc0000]/25">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-xl mb-1 group-hover:text-white transition-colors truncate">
                    {project.name}
                  </h3>
                  <div className="text-[#cc0000] text-xs font-medium tracking-wide">
                    {project.category}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[#a3a3a3] text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.summary}
                    </p>

                    {/* Highlights */}
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-5">
                        {project.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                            <span className="w-1 h-1 mt-1.5 rounded-full bg-[#cc0000] flex-shrink-0" />
                            <span className="line-clamp-1">{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs border border-white/8 text-[#a3a3a3] rounded bg-white/[0.02]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-1.5 py-0.5 text-[10px] text-[#737373]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Stats & GitHub Action */}
                  <div className="pt-4 border-t border-white/5 space-y-3">
                    {/* Stars, Forks & Updated info */}
                    <div className="flex items-center justify-between text-[11px] text-[#737373]">
                      <div className="flex items-center gap-3">
                        {project.stars > 0 && (
                          <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors">
                            <svg className="w-3 h-3 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                            {project.stars}
                          </span>
                        )}
                        {project.forks > 0 && (
                          <span className="inline-flex items-center gap-1 hover:text-white transition-colors">
                            <svg className="w-3 h-3 fill-current" viewBox="0 0 16 16">
                              <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5A2.25 2.25 0 0012.5 6.25v-.878a2.25 2.25 0 10-1.5 0V6.25a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878z" />
                            </svg>
                            {project.forks}
                          </span>
                        )}
                        {updatedDate && (
                          <span className="text-[#737373]">
                            {updatedDate}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[#525252] text-[10px] truncate max-w-[120px]">
                        {project.repoName}
                      </span>
                    </div>

                    {/* GitHub repo button */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border border-white/10 hover:border-[#cc0000]/60 hover:bg-[#cc0000]/10 transition-all duration-200 group/link bg-[#0e0e0e]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4 text-[#a3a3a3] group-hover/link:text-white flex-shrink-0 transition-colors"
                        >
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                        <span className="text-xs font-mono text-[#a3a3a3] group-hover/link:text-white transition-colors truncate">
                          View on GitHub
                        </span>
                      </div>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 14 14"
                        fill="none"
                        className="text-[#cc0000] flex-shrink-0 group-hover/link:translate-x-1 transition-transform"
                      >
                        <path d="M2.5 7H11.5M11.5 7L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Section */}
        {filteredRepos.length > 0 && (
          <div className="mt-14 text-center">
            {hasMore ? (
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={handleLoadMore}
                  className="group inline-flex items-center gap-2.5 px-7 py-3 bg-[#111111] hover:bg-[#cc0000] text-white text-sm font-bold rounded-xl border border-white/10 hover:border-[#cc0000] transition-all duration-300 hover:shadow-[0_0_25px_rgba(204,0,0,0.35)] cursor-pointer"
                >
                  <span>Load More Projects</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="flex items-center gap-2 text-xs text-[#737373]">
                  <span>
                    Showing {Math.min(visibleCount, filteredRepos.length)} of {filteredRepos.length} projects
                  </span>
                  <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#cc0000] transition-all duration-300"
                      style={{
                        width: `${Math.min(100, (visibleCount / filteredRepos.length) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-4 px-6 bg-[#111111] border border-white/5 rounded-2xl">
                <span className="text-xs text-[#a3a3a3]">
                  All {filteredRepos.length} resume projects displayed
                </span>
                <span className="hidden sm:inline text-white/20">•</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#cc0000] hover:text-white transition-colors"
                >
                  <span>Explore Full GitHub Profile</span>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7H11.5M11.5 7L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
