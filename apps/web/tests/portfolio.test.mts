import assert from "node:assert/strict";
import test from "node:test";
import {
  FEATURED_SYSTEMS,
  PROFILE_DATA,
  PROJECT_SUMMARIES,
  TECHNICAL_NOTES,
} from "../data/portfolio.ts";
import {
  SlidingWindowLimiter,
  buildMailtoFallback,
  isContactDeliveryConfigured,
  validateContactPayload,
} from "../lib/contact.ts";
import {
  calculateCalendarMonths,
  getCareerStatistics,
  mergeIntervals,
} from "../lib/engineering.ts";
import { curateGitHubRepositories } from "../lib/github.ts";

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
  const stats = getCareerStatistics(PROFILE_DATA.experience, PROJECT_SUMMARIES);
  assert.equal(stats.breakdown.internship.totalMonths, 16);
  assert.equal(stats.breakdown.trainingAndCoursework.totalMonths, 15);
  assert.equal(stats.totalMonths, 16);
  assert.equal(stats.displayLabel, "Applied AI Engineering");
  assert.equal(stats.displayValue, "16 Months");
  assert.equal(stats.systemsCount, FEATURED_SYSTEMS.length);
});

test("portfolio data stays grounded with clean cross-links and expanded specs", () => {
  assert.equal(FEATURED_SYSTEMS.length, 4);
  assert.equal(TECHNICAL_NOTES.length, 3);
  assert.equal(PROFILE_DATA.featuredRepositories.length, 7);
  assert.ok(PROFILE_DATA.education.degree.includes("B.Tech"));
  assert.ok(PROFILE_DATA.education.institution.includes("JIET"));

  const systemSlugs = new Set(FEATURED_SYSTEMS.map((s) => s.slug));
  for (const note of TECHNICAL_NOTES) {
    assert.ok(note.publishedAt.length === 10);
    assert.ok(note.codeBlock && note.codeBlock.code.length > 20);
    if (note.relatedSystem) {
      assert.ok(systemSlugs.has(note.relatedSystem.slug));
    }
  }
  for (const sys of FEATURED_SYSTEMS) {
    assert.ok(sys.quickStart.code.length > 10);
    assert.ok(sys.telemetryArtifact.code.length > 20);
    assert.ok(sys.tradeoffs.length >= 2);
  }
});

test("curateGitHubRepositories filters out off-brand repos, normalizes stack, and sorts newest pushed first", () => {
  const raw = [
    {
      id: 1,
      name: "linkedin-banner",
      full_name: "Hardik-Sankhla/linkedin-banner",
      description: "banners",
      html_url: "https://github.com/Hardik-Sankhla/linkedin-banner",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      created_at: "2026-12-01T00:00:00Z",
      pushed_at: "2026-12-31T00:00:00Z",
      private: false,
      fork: false,
    },
    {
      id: 2,
      name: "LGTM_Microservices_Observability_Stack",
      full_name: "Hardik-Sankhla/LGTM_Microservices_Observability_Stack",
      description: "raw github desc",
      html_url:
        "https://github.com/Hardik-Sankhla/LGTM_Microservices_Observability_Stack",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      created_at: "2025-05-01T00:00:00Z",
      pushed_at: "2026-01-08T03:33:38Z",
      private: false,
      fork: false,
    },
    {
      id: 3,
      name: "ReadRadar",
      full_name: "Hardik-Sankhla/ReadRadar",
      description: "raw",
      html_url: "https://github.com/Hardik-Sankhla/ReadRadar",
      language: "HTML",
      stargazers_count: 1,
      forks_count: 0,
      created_at: "2026-07-07T00:00:00Z",
      pushed_at: "2026-12-13T15:57:05Z",
      private: false,
      fork: false,
    },
  ];

  const curated = curateGitHubRepositories(raw);
  assert.equal(curated.length, 2);
  assert.equal(curated[0].name, "ReadRadar");
  assert.equal(curated[0].language, "Astro / TypeScript");
  assert.equal(curated[1].name, "LGTM_Microservices_Observability_Stack");
  assert.equal(curated[1].language, "Docker / OTel");
  assert.equal(curated[1].isFeatured, true);
});

test("isContactDeliveryConfigured detects configured relay providers", () => {
  assert.equal(isContactDeliveryConfigured({}), false);
  assert.equal(isContactDeliveryConfigured({ RESEND_API_KEY: "re_123" }), true);
  assert.equal(
    isContactDeliveryConfigured({ WEB3FORMS_ACCESS_KEY: "w3f_123" }),
    true
  );
  assert.equal(
    isContactDeliveryConfigured({ CONTACT_WEBHOOK_URL: "https://hook.test" }),
    true
  );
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
    message:
      "Interested in discussing your sandbox and observability architecture.",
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
