import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  buildMailtoFallback,
  SlidingWindowLimiter,
  validateContactPayload,
} from "../lib/contact.ts";
import {
  calculateCalendarMonths,
  calculateElapsedClock,
  getCareerStatistics,
  mergeIntervals,
} from "../lib/engineering.ts";
import type { ProfileData, ProjectSummary } from "../lib/types.ts";

const generatedDir = path.resolve(import.meta.dirname, "../generated");
const profile = JSON.parse(
  readFileSync(path.join(generatedDir, "profile.json"), "utf-8")
) as ProfileData;
const projects = (
  JSON.parse(readFileSync(path.join(generatedDir, "projects.json"), "utf-8")) as {
    projects: ProjectSummary[];
  }
).projects;

test("calculateCalendarMonths counts inclusive months accurately", () => {
  assert.equal(calculateCalendarMonths("2025-09-01", "2026-02-28"), 6);
  assert.equal(calculateCalendarMonths("2024-11-01", "2025-04-30"), 6);
  assert.equal(calculateCalendarMonths("2025-05-01", "2025-08-31"), 4);
  assert.equal(calculateCalendarMonths("2026-01-01", "2025-01-01"), 0);
});

test("mergeIntervals merges overlapping and adjacent date ranges without double counting", () => {
  const merged = mergeIntervals([
    ["2024-11-01", "2025-04-30"],
    ["2025-05-01", "2025-08-31"],
    ["2025-09-01", "2026-02-28"],
  ]);
  assert.deepEqual(merged, [["2024-11-01", "2026-02-28"]]);
});

test("getCareerStatistics separates internships from training and coursework", () => {
  const stats = getCareerStatistics(profile.experience, projects);
  assert.equal(stats.breakdown.internship.totalMonths, 16);
  assert.equal(stats.breakdown.trainingAndCoursework.totalMonths, 15);
  assert.equal(stats.totalMonths, 16);
  assert.equal(stats.displayLabel, "Verified Internships");
  assert.equal(stats.displayValue, "16 Months");
  assert.equal(stats.systemsCount, projects.length);
});

test("calculateElapsedClock computes days, hours, minutes, seconds", () => {
  const start = "2026-01-01T00:00:00Z";
  const now = Date.parse("2026-01-03T04:05:06Z");
  const elapsed = calculateElapsedClock(start, now);
  assert.equal(elapsed.days, 2);
  assert.equal(elapsed.hours, 4);
  assert.equal(elapsed.minutes, 5);
  assert.equal(elapsed.seconds, 6);
});

test("validateContactPayload enforces required fields, lengths, email, and honeypot", () => {
  const honeypot = validateContactPayload({
    name: "Bot",
    email: "bot@example.com",
    subject: "Hello",
    message: "This is a bot message.",
    website: "https://spam.example",
  });
  assert.equal(honeypot.ok, false);

  const invalid = validateContactPayload({
    name: "A",
    email: "bad-email",
    subject: "",
    message: "short",
  });
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.ok(invalid.errors.name);
    assert.ok(invalid.errors.email);
    assert.ok(invalid.errors.subject);
    assert.ok(invalid.errors.message);
  }

  const valid = validateContactPayload({
    name: "Hardik Reviewer",
    email: "reviewer@example.com",
    subject: "AI Systems Collaboration",
    message: "Interested in discussing your OpenTelemetry LLM evaluation architecture.",
    website: "",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    const mailto = buildMailtoFallback("test@example.com", valid.data);
    assert.ok(mailto.startsWith("mailto:test@example.com?subject="));
  }
});

test("SlidingWindowLimiter enforces max requests within window", () => {
  const limiter = new SlidingWindowLimiter(2, 60_000);
  const t0 = 1_000_000;
  assert.equal(limiter.check("1.2.3.4", t0).allowed, true);
  assert.equal(limiter.check("1.2.3.4", t0 + 1000).allowed, true);
  const third = limiter.check("1.2.3.4", t0 + 2000);
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds >= 57);
  assert.equal(limiter.check("1.2.3.4", t0 + 61_000).allowed, true);
});
