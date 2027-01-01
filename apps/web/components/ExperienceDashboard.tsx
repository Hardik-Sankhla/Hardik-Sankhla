"use client";

import { useState } from "react";
import type {
  CareerStatistics,
  ExperienceEntry,
  GitHubTelemetry,
} from "../lib/types";
import { RichText } from "./RichText";

type ExperienceDashboardProps = {
  career: CareerStatistics;
  experience: ExperienceEntry[];
  initialTelemetry: GitHubTelemetry;
};

export default function ExperienceDashboard({
  career,
  experience,
  initialTelemetry,
}: ExperienceDashboardProps) {
  const [telemetry, setTelemetry] = useState<GitHubTelemetry>(initialTelemetry);
  const [refreshing, setRefreshing] = useState(false);

  const internships = experience.filter((e) => e.category === "internship");
  const training = experience.filter((e) => e.category !== "internship");

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/engineering/dashboard?refresh=1");
      const json = (await res.json()) as {
        success?: boolean;
        data?: { github?: GitHubTelemetry };
      };
      if (res.ok && json.success && json.data?.github) {
        setTelemetry(json.data.github);
      }
    } catch {
      // keep snapshot silently
    } finally {
      setRefreshing(false);
    }
  };

  const latestPushDate = telemetry.latestActivity
    ? telemetry.latestActivity.slice(0, 10)
    : "—";

  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container">
          <p className="hero-kicker">Engineering Chronicle</p>
          <h1
            className="hero-title"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
          >
            Experience &amp; Curated Telemetry
          </h1>
          <p className="hero-summary">
            Overlap-merged engineering timeline separating Gyan Netra internship
            ownership from coursework and training, paired with live status from
            curated public systems.
          </p>

          <div className="metrics-strip">
            <div className="metric-cell">
              <span className="metric-num">{career.displayValue}</span>
              <span className="metric-label">{career.displayLabel}</span>
            </div>
            <div className="metric-cell">
              <span className="metric-num">
                {String(
                  career.breakdown.trainingAndCoursework.totalMonths
                ).padStart(2, "0")}{" "}
                Months
              </span>
              <span className="metric-label">Training &amp; Coursework</span>
            </div>
            <div className="metric-cell">
              <span className="metric-num">
                {String(telemetry.publicReposCount).padStart(2, "0")}
              </span>
              <span className="metric-label">Curated Engineering Repos</span>
            </div>
            <div className="metric-cell">
              <span className="metric-num">{latestPushDate}</span>
              <span className="metric-label">Latest Curated Repo Push</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">01 / Applied Engineering</p>
              <h2>Gyan Netra Progression (Nov 2024 – Feb 2026)</h2>
            </div>
            <span className="section-meta">
              {career.totalMonths} overlap-merged months
            </span>
          </div>

          <div className="timeline">
            {internships.map((exp) => (
              <article key={exp.id} className="timeline-row">
                <div>
                  <div className="timeline-period">{exp.periodLabel}</div>
                  <div className="timeline-org">
                    {exp.organization} · {exp.location}
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <span className="badge badge-accent">{exp.scopeLabel}</span>
                  </div>
                </div>
                <div>
                  <h3 className="timeline-role">{exp.title}</h3>
                  <p className="timeline-desc">
                    <RichText text={exp.description} />
                  </p>
                  <ul className="spec-list" style={{ marginBottom: 14 }}>
                    {exp.highlights.map((item) => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 24 }} className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Calculation Rule</th>
                  <th>Verified Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gyan Netra Applied Internships</td>
                  <td>
                    Merged inclusive calendar months across Phase 1, Phase 2,
                    and AI Engineer
                  </td>
                  <td className="nowrap">
                    {career.breakdown.internship.totalMonths} months
                  </td>
                </tr>
                <tr>
                  <td>Training &amp; Coursework</td>
                  <td>
                    Tracked separately from employment (SEED Infotech,
                    LinuxWorld, School of AI)
                  </td>
                  <td className="nowrap">
                    {career.breakdown.trainingAndCoursework.totalMonths} months
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">02 / Live GitHub Sync</p>
              <h2>Curated Systems Activity</h2>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn btn-secondary btn-sm"
            >
              {refreshing ? "Refreshing…" : "Refresh Live"}
            </button>
          </div>

          <p className="spec-text" style={{ marginBottom: 18 }}>
            Source: <strong>{telemetry.source}</strong> · Synced{" "}
            {telemetry.fetchedAt.slice(0, 19).replace("T", " ")} UTC
            {telemetry.topLanguages.length > 0
              ? ` · Stack split: ${telemetry.topLanguages
                  .map((l) => `${l.language} (${l.count})`)
                  .join(", ")}`
              : ""}
          </p>

          <div className="data-table-wrap desktop-repo-table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Repository</th>
                  <th>Tier</th>
                  <th>Stack</th>
                  <th>Last Pushed</th>
                  <th>Scope</th>
                </tr>
              </thead>
              <tbody>
                {telemetry.repositories.map((repo) => (
                  <tr key={repo.name}>
                    <td className="nowrap">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {repo.name} ↗
                      </a>
                    </td>
                    <td className="nowrap">
                      <span
                        className={`badge${repo.isFeatured ? " badge-accent" : ""}`}
                      >
                        {repo.isFeatured ? "Core" : "Supporting"}
                      </span>
                    </td>
                    <td className="nowrap">{repo.language}</td>
                    <td className="nowrap">{repo.pushedAt.slice(0, 10)}</td>
                    <td>{repo.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-repo-cards">
            {telemetry.repositories.map((repo) => (
              <article key={repo.name} className="card">
                <div className="card-head">
                  <div>
                    <span className="card-code">
                      {repo.language} · {repo.pushedAt.slice(0, 10)}
                    </span>
                    <h3 className="card-title" style={{ fontSize: "1.05rem" }}>
                      {repo.name}
                    </h3>
                  </div>
                  <span
                    className={`badge${repo.isFeatured ? " badge-accent" : ""}`}
                  >
                    {repo.isFeatured ? "Core" : "Supporting"}
                  </span>
                </div>
                <p className="spec-text">{repo.description}</p>
                <div className="card-links">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    GitHub Repo ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">03 / Foundational Training</p>
              <h2>Coursework &amp; Industrial Training</h2>
            </div>
            <span className="section-meta">{training.length} entries</span>
          </div>

          <div className="timeline">
            {training.map((exp) => (
              <article key={exp.id} className="timeline-row">
                <div>
                  <div className="timeline-period">{exp.periodLabel}</div>
                  <div className="timeline-org">
                    {exp.organization} · {exp.location}
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <span className="badge">{exp.scopeLabel}</span>
                  </div>
                </div>
                <div>
                  <h3 className="timeline-role">{exp.title}</h3>
                  <p className="timeline-desc">
                    <RichText text={exp.description} />
                  </p>
                  <ul className="spec-list" style={{ marginBottom: 14 }}>
                    {exp.highlights.map((item) => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
