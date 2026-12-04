export const GITHUB_USERNAME = "ankujpandey";

export interface GithubRepo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
}

interface RawRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

/**
 * Repos never shown in the auto-fetched grid: ones already featured by hand,
 * the profile/portfolio repos, and scratch repos.
 */
export const HIDDEN_REPOS = new Set(
  [
    "task-board",
    "mini_support_desk",
    "kredLink_backend",
    "amrutam_frontend",
    "amrutam-backend",
    "Milking-Tracker-with-Music",
    "whisper-wave",
    "Projexure",
    "e-mart",
    "my_new_portfolio",
    "ankujpandey",
    "testing",
    "form",
    "api-node",
    "Infoformation-Sequrity-",
  ].map(n => n.toLowerCase())
);

/** Pure filter/sort step, kept separate from the network call so it is easy to test. */
export function selectRepos(raw: RawRepo[], limit = 9): GithubRepo[] {
  return raw
    .filter(r => !r.fork && !r.archived && !HIDDEN_REPOS.has(r.name.toLowerCase()))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, limit)
    .map(r => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
    }));
}

/**
 * Fetches public repos at build time and re-validates hourly (ISR), so the
 * grid updates on its own without hitting GitHub on every visit.
 * Returns [] on any failure so the page still renders.
 */
export async function fetchGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return [];
    const raw = (await res.json()) as RawRepo[];
    return Array.isArray(raw) ? selectRepos(raw) : [];
  } catch {
    return [];
  }
}
