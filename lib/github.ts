import { profile, featuredRepos, hiddenRepos } from './data';

// Fetched on the server and cached for an hour (ISR), so visitors never
// wait on GitHub and you stay well under the API rate limit.
const REVALIDATE = 3600;
const API = process.env.GITHUB_API_URL || 'https://api.github.com';

/** Fields we use from GitHub's /users/:user response. */
export interface GitHubUser {
  public_repos: number;
  created_at: string;
}

/** Raw repo shape from GitHub (only the fields we read). */
interface GitHubRepoRaw {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

/** A repo as the site displays it. */
export interface Repo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
}

export interface LanguageCount {
  name: string;
  count: number;
}

function headers(): HeadersInit {
  const h: Record<string, string> = { Accept: 'application/vnd.github+json' };
  // Optional: set GITHUB_TOKEN in Vercel for a higher rate limit.
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

const norm = (name: string) => name.toLowerCase().replace(/[\s_-]+/g, '');
const hidden = new Set(hiddenRepos.map(norm));

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers: headers(),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getGitHubUser(): Promise<GitHubUser | null> {
  return gh<GitHubUser>(`/users/${profile.githubUser}`);
}

export async function getRepos(): Promise<Repo[]> {
  const data = await gh<GitHubRepoRaw[]>(`/users/${profile.githubUser}/repos?per_page=100&sort=pushed`);
  if (!Array.isArray(data)) return [];
  const repos: Repo[] = data
    .filter((r) => !r.fork && !r.archived && !hidden.has(norm(r.name)))
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      topics: r.topics || [],
      pushedAt: r.pushed_at,
    }));
  const rank = (r: Repo) => {
    const i = featuredRepos.indexOf(r.name);
    return i === -1 ? Infinity : i;
  };
  return repos.sort((a, b) => rank(a) - rank(b));
}

export function languageTotals(repos: Repo[]): LanguageCount[] {
  const counts: Record<string, number> = {};
  for (const r of repos) if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));
}

// GitHub's own language colours for the most common ones.
export const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Java: '#b07219',
  'C#': '#178600',
  'C++': '#f34b7d',
  C: '#555555',
  PHP: '#4F5D95',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  Shell: '#89e051',
  'Jupyter Notebook': '#DA5B0B',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  Dart: '#00B4AB',
  Vue: '#41b883',
};
