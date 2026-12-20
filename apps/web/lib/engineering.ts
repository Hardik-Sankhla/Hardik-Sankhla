import type {
  CareerStatistics,
  DurationBucket,
  ElapsedClock,
  ExperienceEntry,
  ProjectSummary,
} from "./types";

const DAY_MS = 86_400_000;

function parseIsoUtc(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1);
}

/**
 * Calculate inclusive calendar months between two ISO YYYY-MM-DD dates.
 * Example: 2025-09-01 to 2026-02-28 => 6 months (Sep, Oct, Nov, Dec, Jan, Feb).
 */
export function calculateCalendarMonths(startIso: string, endIso: string): number {
  const [sy, sm] = startIso.split("-").map(Number);
  const [ey, em] = endIso.split("-").map(Number);
  if (!sy || !sm || !ey || !em) {
    return 0;
  }
  const diff = (ey - sy) * 12 + (em - sm) + 1;
  return diff > 0 ? diff : 0;
}

/**
 * Merge overlapping or adjacent [startIso, endIso] date intervals so
 * concurrent roles are never double-counted.
 */
export function mergeIntervals(
  intervals: Array<[string, string]>
): Array<[string, string]> {
  if (intervals.length === 0) {
    return [];
  }

  const sorted = [...intervals].sort((a, b) => parseIsoUtc(a[0]) - parseIsoUtc(b[0]));
  const merged: Array<[string, string]> = [sorted[0]];

  for (let i = 1; i < sorted.length; i += 1) {
    const [curStart, curEnd] = sorted[i];
    const last = merged[merged.length - 1];
    const lastEndMs = parseIsoUtc(last[1]);
    const curStartMs = parseIsoUtc(curStart);

    if (curStartMs <= lastEndMs + DAY_MS) {
      if (parseIsoUtc(curEnd) > lastEndMs) {
        last[1] = curEnd;
      }
    } else {
      merged.push([curStart, curEnd]);
    }
  }

  return merged;
}

function summarizeIntervals(
  intervals: Array<[string, string]>
): DurationBucket {
  const merged = mergeIntervals(intervals);
  const totalMonths = merged.reduce(
    (sum, [s, e]) => sum + calculateCalendarMonths(s, e),
    0
  );
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    totalMonths,
  };
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Compute transparent, overlap-merged career statistics separated by category
 * (professional, internship, training/coursework) to prevent experience inflation.
 */
export function getCareerStatistics(
  experience: ExperienceEntry[],
  projects: ProjectSummary[]
): CareerStatistics {
  const fallbackEnd = todayIso();

  const professionalIntervals: Array<[string, string]> = [];
  const internshipIntervals: Array<[string, string]> = [];
  const trainingIntervals: Array<[string, string]> = [];

  for (const entry of experience) {
    if (!entry.startDate) {
      continue;
    }
    const end = entry.endDate ?? fallbackEnd;
    if (entry.category === "professional") {
      professionalIntervals.push([entry.startDate, end]);
    } else if (entry.category === "internship") {
      internshipIntervals.push([entry.startDate, end]);
    } else {
      trainingIntervals.push([entry.startDate, end]);
    }
  }

  const professional = summarizeIntervals(professionalIntervals);
  const internship = summarizeIntervals(internshipIntervals);
  const trainingAndCoursework = summarizeIntervals(trainingIntervals);

  // Career duration excludes training and coursework
  const employmentMerged = mergeIntervals([
    ...professionalIntervals,
    ...internshipIntervals,
  ]);
  const totalMonths = employmentMerged.reduce(
    (sum, [s, e]) => sum + calculateCalendarMonths(s, e),
    0
  );

  const earliestStart =
    employmentMerged.length > 0 ? employmentMerged[0][0] : null;

  let displayLabel = "Training";
  let displayValue = `${String(trainingAndCoursework.totalMonths).padStart(2, "0")} Months`;
  let displayCompact = `${trainingAndCoursework.totalMonths} Mos`;

  if (professional.totalMonths > 0) {
    displayLabel = "Experience";
    displayValue =
      professional.years > 0
        ? `${professional.years}+ Years`
        : `${String(professional.totalMonths).padStart(2, "0")} Months`;
    displayCompact =
      professional.years > 0
        ? `${professional.years}+ Yrs`
        : `${professional.totalMonths} Mos`;
  } else if (internship.totalMonths > 0) {
    displayLabel = "Verified Internships";
    displayValue = `${String(internship.totalMonths).padStart(2, "0")} Months`;
    displayCompact = `${internship.totalMonths} Mos`;
  }

  const activeSystems = projects.filter(
    (p) => (p.status ?? "active").toLowerCase() === "active"
  ).length;

  return {
    careerYears: Math.floor(totalMonths / 12),
    careerMonths: totalMonths % 12,
    totalMonths,
    precision: "merged_verified_intervals_excluding_training",
    systemsCount: projects.length,
    activeSystems,
    startDate: earliestStart,
    displayLabel,
    displayValue,
    displayCompact,
    breakdown: {
      professional,
      internship,
      trainingAndCoursework,
    },
  };
}

/**
 * Compute elapsed wall-clock time since a project/repository ISO timestamp.
 */
export function calculateElapsedClock(
  startTimestamp: string,
  nowMs: number = Date.now()
): ElapsedClock {
  const startMs = Date.parse(startTimestamp);
  if (Number.isNaN(startMs) || nowMs <= startMs) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 };
  }

  const totalSeconds = Math.floor((nowMs - startMs) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, totalSeconds };
}
