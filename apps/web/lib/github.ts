import profileJson from "../generated/profile.json";
import type {
  GitHubTelemetry,
  LanguageStat,
  LiveGitHubCommit,
  LiveGitHubRepo,
  ProfileData,
} from "./types";

const profile = profileJson as ProfileData;
const GITHUB_USER = profile.identity.handle || "Hardik-Sankhla";
const EXCLUDED_REPOS = new Set([
  "test-actions-compare",
  "undercover",
  "hermes-workspace-backup-dell-7390",
]);

type RawGitHubRepo = {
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

type RawGitHubCommit = {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      date: string;
    } | null;
  };
};

let memoryCache: { expiresAt: number; data: GitHubTelemetry } | null = null;
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

function buildFallbackTelemetry(authenticated: boolean): GitHubTelemetry {
  const now = new Date().toISOString();
  const repositories: LiveGitHubRepo[] = profile.featuredRepositories.map(
    (seed, idx) => ({
      id: 1000 + idx,
      name: seed.name,
      fullName: seed.fullName,
      description: seed.description,
      htmlUrl: `https://github.com/${seed.fullName}`,
      language: seed.category.includes("Infra") ? "Python" : "Python",
      stars: 0,
      forks: 0,
      createdAt: "2025-01-01T00:00:00Z",
      pushedAt: now,
      topics: [],
      isFeatured: true,
      category: seed.category,
    })
  );

  return {
    username: GITHUB_USER,
    source: "snapshot-fallback",
    authenticated,
    fetchedAt: now,
    rateLimitRemaining: null,
    publicReposCount: repositories.length,
    totalStars: 0,
    recentCommitsCount: 0,
    commitsLast30Days: 0,
    latestActivity: null,
    topLanguages: [
      { language: "Python", count: 4 },
      { language: "TypeScript", count: 2 },
    ],
    repositories,
    recentCommits: [],
    activityCalendar: {},
  };
}

function buildHeaders(token?: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Hardik-Sankhla-Portfolio/2.0",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function getGitHubTelemetry(forceRefresh = false): Promise<GitHubTelemetry> {
  const now = Date.now();
  if (!forceRefresh && memoryCache && memoryCache.expiresAt > now) {
    return memoryCache.data;
  }

  const token = process.env.GITHUB_TOKEN?.trim() || undefined;
  const headers = buildHeaders(token);
  const featuredMap = new Map(
    profile.featuredRepositories.map((r) => [r.name.toLowerCase(), r])
  );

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
    const publicOriginal = rawRepos.filter(
      (r) => !r.fork && !r.private && !r.archived && !EXCLUDED_REPOS.has(r.name)
    );

    const repositories: LiveGitHubRepo[] = publicOriginal.map((r) => {
      const seed = featuredMap.get(r.name.toLowerCase());
      return {
        id: r.id,
        name: r.name,
        fullName: r.full_name,
        description: r.description || seed?.description || "Engineering repository",
        htmlUrl: r.html_url,
        language: r.language,
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        createdAt: r.created_at,
        pushedAt: r.pushed_at ?? r.created_at,
        topics: Array.isArray(r.topics) ? r.topics : [],
        isFeatured: Boolean(seed),
        category: seed?.category,
      };
    });

    // Sort featured first for UX, then by most recent push
    repositories.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) {
        return a.isFeatured ? -1 : 1;
      }
      return Date.parse(b.pushedAt) - Date.parse(a.pushedAt);
    });

    // Language breakdown
    const langCounts = new Map<string, number>();
    let totalStars = 0;
    for (const repo of repositories) {
      totalStars += repo.stars;
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }
    const topLanguages: LanguageStat[] = Array.from(langCounts.entries())
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    // Fetch recent commits across top 6 most recently pushed original repos in parallel
    const commitTargets = [...publicOriginal]
      .sort((a, b) => Date.parse(b.pushed_at ?? b.created_at) - Date.parse(a.pushed_at ?? a.created_at))
      .slice(0, 6);

    const commitResponses = await Promise.allSettled(
      commitTargets.map(async (repo) => {
        const res = await fetch(
          `https://api.github.com/repos/${encodeURIComponent(GITHUB_USER)}/${encodeURIComponent(repo.name)}/commits?per_page=20`,
          {
            headers,
            signal: AbortSignal.timeout(4000),
            next: { revalidate: 3600 },
          }
        );
        if (!res.ok) {
          return [] as LiveGitHubCommit[];
        }
        const items = (await res.json()) as RawGitHubCommit[];
        return items
          .filter((c) => Boolean(c.commit?.author?.date))
          .map((c) => ({
            sha: c.sha,
            shortSha: c.sha.slice(0, 7),
            repo: repo.name,
            message: c.commit.message.split("\n")[0].slice(0, 120),
            authorDate: c.commit.author?.date ?? repo.created_at,
            url: c.html_url,
          }));
      })
    );

    const allCommits: LiveGitHubCommit[] = [];
    for (const result of commitResponses) {
      if (result.status === "fulfilled") {
        allCommits.push(...result.value);
      }
    }
    allCommits.sort((a, b) => Date.parse(b.authorDate) - Date.parse(a.authorDate));

    const thirtyDaysAgo = Date.now() - 30 * 86_400_000;
    const commitsLast30Days = allCommits.filter(
      (c) => Date.parse(c.authorDate) >= thirtyDaysAgo
    ).length;

    const activityCalendar: Record<string, number> = {};
    for (const commit of allCommits) {
      const day = commit.authorDate.slice(0, 10);
      activityCalendar[day] = (activityCalendar[day] ?? 0) + 1;
    }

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
      recentCommitsCount: allCommits.length,
      commitsLast30Days,
      latestActivity: allCommits[0]?.authorDate ?? repositories[0]?.pushedAt ?? null,
      topLanguages,
      repositories,
      recentCommits: allCommits.slice(0, 15),
      activityCalendar,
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
