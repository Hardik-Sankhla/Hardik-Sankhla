export type ProfileIdentity = {
  name: string;
  handle: string;
  title: string;
  tagline: string;
  location: string;
  timezone: string;
  email: string;
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  summary: string;
  philosophy: string;
  interests: string[];
};

export type EducationInfo = {
  degree: string;
  institution: string;
  period: string;
  startDate: string;
  endDate: string;
  status: string;
  rollNumber: string;
  enrollmentNumber: string;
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

export type SkillGroup = {
  id: string;
  category: string;
  tier: string;
  skills: string[];
};

export type CertificationEntry = {
  name: string;
  issuer: string;
  code: string;
};

export type CurrentlyBuildingItem = {
  title: string;
  focus: string;
  stack: string[];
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
  skillGroups: SkillGroup[];
  certifications: CertificationEntry[];
  currentlyBuilding: CurrentlyBuildingItem[];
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
