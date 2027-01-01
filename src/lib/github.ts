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
    return path || "Kalkidan-Amare";
  } catch {
    return "Kalkidan-Amare";
  }
}

/** This site and the profile README are not worth a card. */
const HIDDEN_REPOS = new Set(["portfolio_website", getUsername()]);

/** Repos to show first, with a description that wins over the one on GitHub. */
const CURATED: { name: string; language: string; description: string }[] = [
  {
    name: "operator-agent",
    language: "Python",
    description:
      "A small team of AI agents that runs a simulated sales process for two software services, with evals, traces and memory.",
  },
  {
    name: "codecoach-app",
    language: "Python",
    description:
      "Recommends your next 10 Codeforces problems: hard enough to learn from, easy enough to finish.",
  },
  {
    name: "lost_and_found",
    language: "Python",
    description:
      "Matches lost items with found ones on a university campus, using hybrid scoring.",
  },
  {
    name: "medical-telegram-warehouse",
    language: "Python",
    description:
      "ELT pipeline for medical Telegram channels with dbt, Dagster, YOLOv8 and FastAPI.",
  },
  {
    name: "Intelligent_complaint_analysis_for_financial_services",
    language: "Python",
    description:
      "RAG chatbot that answers questions about customer complaints and shows its sources.",
  },
  {
    name: "Credit_Risk_Probability_Model_for_Alternative_Data",
    language: "Python",
    description:
      "Credit risk modeling on transaction data, with MLflow tracking and an inference API.",
  },
];

const FALLBACK: GithubData = {
  username: getUsername(),
  followers: 0,
  publicRepos: CURATED.length,
  totalStars: 0,
  fallback: true,
  repos: CURATED.map((r) => ({
    ...r,
    url: `${site.github}/${r.name}`,
    stars: 0,
    forks: 0,
    updatedAt: new Date().toISOString(),
  })),
};

interface GhRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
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
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
        headers,
        next: { revalidate: 86400 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) return FALLBACK;

    const user = (await userRes.json()) as GhUser;
    const allRepos = (await reposRes.json()) as GhRepo[];
    if (!Array.isArray(allRepos)) return FALLBACK;

    // Curated repos first, in order, then the most recently pushed.
    const rank = (r: GhRepo) => {
      const i = CURATED.findIndex((c) => c.name === r.name);
      return i === -1 ? CURATED.length : i;
    };
    const repos: Repo[] = allRepos
      .filter((r) => !r.fork && !r.archived && !HIDDEN_REPOS.has(r.name))
      .sort((a, b) => rank(a) - rank(b) || b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description:
          CURATED.find((c) => c.name === r.name)?.description ?? r.description ?? "",
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.pushed_at,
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
