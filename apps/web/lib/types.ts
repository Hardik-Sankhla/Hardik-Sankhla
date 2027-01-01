export type ProfileIdentity = {
  name: string;
  handle: string;
  title: string;
  headline: string;
  tagline: string;
  location: string;
  timezone: string;
  email: string;
  portfolioUrl: string;
  personalSiteUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  summary: string;
};

export type EducationInfo = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  focus: string[];
  coursework: string[];
};

export type ExperienceEntry = {
  id: string;
  organization: string;
  title: string;
  category: "professional" | "internship" | "training" | "coursework";
  employmentType: string;
  payLabel: string;
  startDate: string;
  endDate: string | null;
  periodLabel: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
};

export type CertificationEntry = {
  name: string;
  issuer: string;
  code: string;
};

export type ArchitectureDiagramSpec = {
  nodes: Array<{
    code: string;
    label: string;
    sublabel: string;
  }>;
  edgeLabels: string[];
};

export type FeaturedSystem = {
  slug: string;
  code: string;
  name: string;
  subtitle: string;
  repoName: string;
  repoUrl: string;
  language: string;
  license: string;
  problem: string;
  architecture: string[];
  verification: string[];
  stack: string[];
  diagram: ArchitectureDiagramSpec;
};

export type SecondaryRepo = {
  name: string;
  fullName: string;
  repoUrl: string;
  language: string;
  summary: string;
};

export type TechnicalNote = {
  slug: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  readingTime: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export type FeaturedRepoSeed = {
  name: string;
  fullName: string;
  category: string;
  description: string;
};

export type ProfileData = {
  identity: ProfileIdentity;
  education: EducationInfo;
  experience: ExperienceEntry[];
  certifications: CertificationEntry[];
  featuredRepositories: FeaturedRepoSeed[];
};

export type ProjectSummary = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  status?: string;
};

export type DurationBucket = {
  years: number;
  months: number;
  totalMonths: number;
};

export type CareerStatistics = {
  careerYears: number;
  careerMonths: number;
  totalMonths: number;
  precision: string;
  systemsCount: number;
  activeSystems: number;
  startDate: string | null;
  displayLabel: string;
  displayValue: string;
  displayCompact: string;
  breakdown: {
    professional: DurationBucket;
    internship: DurationBucket;
    trainingAndCoursework: DurationBucket;
  };
};

export type LiveGitHubRepo = {
  id: number;
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  createdAt: string;
  pushedAt: string;
  topics: string[];
  isFeatured: boolean;
  category?: string;
};

export type LiveGitHubCommit = {
  sha: string;
  shortSha: string;
  repo: string;
  message: string;
  authorDate: string;
  url: string;
};

export type LanguageStat = {
  language: string;
  count: number;
};

export type GitHubTelemetry = {
  username: string;
  source: "github-live" | "snapshot-fallback";
  authenticated: boolean;
  fetchedAt: string;
  rateLimitRemaining: number | null;
  publicReposCount: number;
  totalStars: number;
  recentCommitsCount: number;
  commitsLast30Days: number;
  latestActivity: string | null;
  topLanguages: LanguageStat[];
  repositories: LiveGitHubRepo[];
  recentCommits: LiveGitHubCommit[];
  activityCalendar: Record<string, number>;
};

export type ElapsedClock = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
};
