import { site } from "@/lib/data/site";

export interface Repo {
  name: string;
  description: string;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GithubData {
  username: string;
  followers: number;
  publicRepos: number;
  totalStars: number;
  repos: Repo[];
  /** True when live data couldn't be fetched and we fell back to curated data. */
  fallback: boolean;
}

/** Derive the GitHub username from the profile URL in site config. */
function getUsername(): string {
  try {
    const path = new URL(site.github).pathname.replace(/\//g, "");
    return path || "kalkidan";
  } catch {
    return "kalkidan";
  }
}

const FALLBACK: GithubData = {
  username: getUsername(),
  followers: 0,
  publicRepos: 8,
  totalStars: 0,
  fallback: true,
  repos: [
    {
      name: "rural-agent-network",
      description: "Event-driven backend bringing AI-assisted services to low-connectivity regions.",
      url: site.github,
      language: "Go",
      stars: 0,
      forks: 0,
      updatedAt: new Date().toISOString(),
    },
    {
      name: "explainable-credit-scoring",
      description: "Credit scoring engine with a first-class, auditable explanation layer.",
      url: site.github,
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: new Date().toISOString(),
    },
    {
      name: "ade",
      description: "Full-stack product built end-to-end with an automated deploy pipeline.",
      url: site.github,
      language: "Java",
      stars: 0,
      forks: 0,
      updatedAt: new Date().toISOString(),
    },
  ],
};

interface GhRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

interface GhUser {
  followers: number;
  public_repos: number;
}

/**
 * Fetches public GitHub data at build time (revalidated daily on Vercel).
 * Any failure — rate limit, network, offline build — falls back to curated
 * data so the build and page never break.
 */
export async function getGithubData(): Promise<GithubData> {
  const username = getUsername();
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 86400 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 86400 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) return FALLBACK;

    const user = (await userRes.json()) as GhUser;
    const allRepos = (await reposRes.json()) as GhRepo[];
    if (!Array.isArray(allRepos)) return FALLBACK;

    const repos: Repo[] = allRepos
      .filter((r) => !r.fork && !r.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description ?? "",
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at,
      }));

    const totalStars = allRepos.reduce((sum, r) => sum + r.stargazers_count, 0);

    return {
      username,
      followers: user.followers,
      publicRepos: user.public_repos,
      totalStars,
      repos,
      fallback: false,
    };
  } catch {
    return FALLBACK;
  }
}
