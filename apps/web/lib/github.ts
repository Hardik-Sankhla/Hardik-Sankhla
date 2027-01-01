import { PROFILE_DATA } from "../data/portfolio.ts";
import type {
  FeaturedRepoSeed,
  GitHubTelemetry,
  LanguageStat,
  LiveGitHubRepo,
} from "./types";

const GITHUB_USER = PROFILE_DATA.identity.handle || "Hardik-Sankhla";

export type RawGitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  pushed_at: string | null;
  private: boolean;
  fork: boolean;
  archived?: boolean;
  topics?: string[];
};

const CORE_SLUGS = new Set([
  "relay-connect",
  "sandboxlab",
  "hardik-llm-lab",
  "lgtm_microservices_observability_stack",
]);

let memoryCache: { expiresAt: number; data: GitHubTelemetry } | null = null;
const CACHE_TTL_MS = 1000 * 60 * 30;

/**
 * Filter raw GitHub repositories down to the strict curated allowlist,
 * normalize canonical language & clean descriptions from seeds, and sort
 * strictly newest-pushed first.
 */
export function curateGitHubRepositories(
  rawRepos: RawGitHubRepo[],
  curatedSeeds: FeaturedRepoSeed[] = PROFILE_DATA.featuredRepositories
): LiveGitHubRepo[] {
  const seedMap = new Map(
    curatedSeeds.map((seed) => [seed.name.toLowerCase(), seed])
  );

  const curated: LiveGitHubRepo[] = [];

  for (const r of rawRepos) {
    if (r.private || r.fork || r.archived) {
      continue;
    }
    const seed = seedMap.get(r.name.toLowerCase());
    if (!seed) {
      continue;
    }

    curated.push({
      id: r.id,
      name: r.name,
      fullName: r.full_name,
      description: seed.description,
      htmlUrl: r.html_url,
      language: seed.language || r.language || "Code",
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      createdAt: r.created_at,
      pushedAt: r.pushed_at ?? r.created_at,
      topics: Array.isArray(r.topics) ? r.topics : [],
      isFeatured: CORE_SLUGS.has(r.name.toLowerCase()),
      category: seed.category,
    });
  }

  curated.sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt));
  return curated;
}

function summarizeLanguages(repositories: LiveGitHubRepo[]): LanguageStat[] {
  const counts = new Map<string, number>();
  for (const repo of repositories) {
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count);
}

function buildFallbackTelemetry(authenticated: boolean): GitHubTelemetry {
  const fallbackDates: Record<string, string> = {
    ReadRadar: "2026-12-13T15:57:05Z",
    "hardik-llm-lab": "2026-10-19T09:37:47Z",
    sandboxlab: "2026-09-08T09:34:22Z",
    "base-infrastructure": "2026-07-23T15:44:27Z",
    "nvidia-nemotron-reasoning": "2026-03-29T18:59:42Z",
    "relay-connect": "2026-03-29T18:43:24Z",
    LGTM_Microservices_Observability_Stack: "2026-01-08T03:33:38Z",
  };

  const repositories: LiveGitHubRepo[] = PROFILE_DATA.featuredRepositories
    .map((seed, idx) => {
      const pushed = fallbackDates[seed.name] ?? "2026-01-08T00:00:00Z";
      return {
        id: 1000 + idx,
        name: seed.name,
        fullName: seed.fullName,
        description: seed.description,
        htmlUrl: `https://github.com/${seed.fullName}`,
        language: seed.language,
        stars: 0,
        forks: 0,
        createdAt: "2025-01-01T00:00:00Z",
        pushedAt: pushed,
        topics: [],
        isFeatured: CORE_SLUGS.has(seed.name.toLowerCase()),
        category: seed.category,
      };
    })
    .sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt));

  return {
    username: GITHUB_USER,
    source: "snapshot-fallback",
    authenticated,
    fetchedAt: new Date().toISOString(),
    rateLimitRemaining: null,
    publicReposCount: repositories.length,
    totalStars: 0,
    latestActivity: repositories[0]?.pushedAt ?? null,
    topLanguages: summarizeLanguages(repositories),
    repositories,
  };
}

function buildHeaders(token?: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Hardik-Sankhla-Portfolio/3.1",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function getGitHubTelemetry(
  forceRefresh = false
): Promise<GitHubTelemetry> {
  const now = Date.now();
  if (!forceRefresh && memoryCache && memoryCache.expiresAt > now) {
    return memoryCache.data;
  }

  const token = process.env.GITHUB_TOKEN?.trim() || undefined;
  const headers = buildHeaders(token);

  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}/repos?per_page=100&sort=pushed&type=owner`,
      {
        headers,
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 3600 },
      }
    );

    if (!reposRes.ok) {
      throw new Error(`GitHub repos API HTTP ${reposRes.status}`);
    }

    const rateLimitHeader = reposRes.headers.get("x-ratelimit-remaining");
    const rateLimitRemaining =
      rateLimitHeader !== null ? Number.parseInt(rateLimitHeader, 10) : null;

    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];
    const repositories = curateGitHubRepositories(rawRepos);
    const totalStars = repositories.reduce((sum, repo) => sum + repo.stars, 0);

    const telemetry: GitHubTelemetry = {
      username: GITHUB_USER,
      source: "github-live",
      authenticated: Boolean(token),
      fetchedAt: new Date().toISOString(),
      rateLimitRemaining: Number.isNaN(rateLimitRemaining ?? NaN)
        ? null
        : rateLimitRemaining,
      publicReposCount: repositories.length,
      totalStars,
      latestActivity: repositories[0]?.pushedAt ?? null,
      topLanguages: summarizeLanguages(repositories),
      repositories,
    };

    memoryCache = {
      expiresAt: Date.now() + CACHE_TTL_MS,
      data: telemetry,
    };
    return telemetry;
  } catch {
    if (memoryCache) {
      return memoryCache.data;
    }
    return buildFallbackTelemetry(Boolean(token));
  }
}
