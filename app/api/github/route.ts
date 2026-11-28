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
}

export interface GitHubApiPayload {
  isLive: boolean;
  username: string;
  profileUrl: string;
  name: string;
  bio: string | null;
  publicRepos: number | null;
  followers: number | null;
  repos: GitHubRepoItem[];
  fetchedAt: string;
}

const FEATURED_SET = new Set(["charizardar", "gamesmith", "luck-ex"]);

function buildFallbackPayload(): GitHubApiPayload {
  return {
    isLive: false,
    username: PROFILE.githubUsername,
    profileUrl: PROFILE.github,
    name: PROFILE.name,
    bio: PROFILE.philosophy,
    publicRepos: null,
    followers: null,
    repos: PROJECTS.map((project) => ({
      name: project.repoName,
      description: project.summary,
      html_url: project.githubUrl,
      language:
        project.repoName === "CharizardAR"
          ? "C#"
          : project.repoName === "gamesmith"
            ? "TypeScript"
            : "JavaScript",
      stargazers_count: null,
      forks_count: null,
      updated_at: null,
      topics: project.technologies.map((t) => t.toLowerCase().replace(/\s+/g, "-")),
      featured: true,
    })),
    fetchedAt: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "Krishna-3D-Portfolio",
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=12`,
        {
          headers,
          next: { revalidate: 3600 },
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
    }>;

    const mapped: GitHubRepoItem[] = reposData
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        updated_at: repo.updated_at,
        topics: repo.topics ?? [],
        featured: FEATURED_SET.has(repo.name.toLowerCase()),
      }))
      .sort((a, b) => Number(b.featured) - Number(a.featured));

    const payload: GitHubApiPayload = {
      isLive: true,
      username: PROFILE.githubUsername,
      profileUrl: userData.html_url || PROFILE.github,
      name: userData.name || PROFILE.name,
      bio: userData.bio ?? PROFILE.philosophy,
      publicRepos: typeof userData.public_repos === "number" ? userData.public_repos : mapped.length,
      followers: typeof userData.followers === "number" ? userData.followers : null,
      repos: mapped.length > 0 ? mapped : buildFallbackPayload().repos,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(buildFallbackPayload(), { status: 200 });
  }
}

