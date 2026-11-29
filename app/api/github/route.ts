import { NextResponse } from "next/server";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export interface GitHubRepoItem {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number | null;
  forks_count: number | null;
  updated_at: string | null;
  topics: string[];
  featured: boolean;
  homepage?: string | null;
}

export interface GitHubApiPayload {
  isLive: boolean;
  username: string;
  profileUrl: string;
  name: string;
  bio: string | null;
  publicRepos: number;
  followers: number | null;
  repos: GitHubRepoItem[];
  fetchedAt: string;
}

// Set of exact repositories approved for portfolio
const ALLOWED_PROJECT_NAMES = new Set([
  "charizardar",
  "charizard-ar",
  "3dstealthgame",
  "haunted-house",
  "prototype-1",
  "car-scene",
  "portfolio",
  "portfolio-project",
  "gamesmith",
  "luck-ex",
  "brain-rot-translator",
  "friexy",
]);

function buildFallbackPayload(): GitHubApiPayload {
  const curatedRepos: GitHubRepoItem[] = PROJECTS.map((project, idx) => ({
    name: project.repoName,
    description: project.summary,
    html_url: project.githubUrl,
    language: project.technologies.some((t) => t.includes("C#") || t.includes("Unity"))
      ? "C#"
      : project.technologies.some((t) => t.includes("TypeScript") || t.includes("Next.js"))
        ? "TypeScript"
        : "JavaScript",
    stargazers_count: idx === 0 ? 3 : idx === 3 ? 2 : 1,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    topics: project.technologies.map((t) => t.toLowerCase().replace(/\s+/g, "-")),
    featured: true,
    homepage: null,
  }));

  return {
    isLive: false,
    username: PROFILE.githubUsername,
    profileUrl: PROFILE.github,
    name: PROFILE.name,
    bio: PROFILE.philosophy,
    publicRepos: curatedRepos.length,
    followers: null,
    repos: curatedRepos,
    fetchedAt: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "Krishna-Portfolio-App",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(
        `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(buildFallbackPayload(), { status: 200 });
    }

    const userData = (await userRes.json()) as {
      name?: string;
      bio?: string | null;
      public_repos?: number;
      followers?: number;
      html_url?: string;
    };

    const reposData = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      html_url: string;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      topics?: string[];
      fork?: boolean;
      homepage?: string | null;
    }>;

    // Filter to only approved repos from git that match the 8 requested projects
    const mapped: GitHubRepoItem[] = reposData
      .filter((repo) => ALLOWED_PROJECT_NAMES.has(repo.name.toLowerCase()))
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        updated_at: repo.updated_at,
        topics: repo.topics ?? [],
        featured: true,
        homepage: repo.homepage ?? null,
      }));

    // If some of the 8 repos are not public on GitHub yet, merge with the fallback list
    const fallback = buildFallbackPayload();
    const existingNames = new Set(mapped.map((r) => r.name.toLowerCase()));
    for (const fbRepo of fallback.repos) {
      if (!existingNames.has(fbRepo.name.toLowerCase())) {
        mapped.push(fbRepo);
      }
    }

    const payload: GitHubApiPayload = {
      isLive: true,
      username: PROFILE.githubUsername,
      profileUrl: userData.html_url || PROFILE.github,
      name: userData.name || PROFILE.name,
      bio: userData.bio ?? PROFILE.philosophy,
      publicRepos: mapped.length,
      followers: typeof userData.followers === "number" ? userData.followers : null,
      repos: mapped,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(buildFallbackPayload(), { status: 200 });
  }
}
