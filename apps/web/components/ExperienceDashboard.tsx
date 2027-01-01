"use client";

import { useState } from "react";
import type {
  CareerStatistics,
  ExperienceEntry,
  GitHubTelemetry,
} from "../lib/types";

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

  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container">
          <p className="hero-kicker">Engineering Chronicle</p>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            Experience &amp; GitHub Telemetry
          </h1>
          <p className="hero-summary">
            Overlap-merged engineering timeline separating Gyan Netra internship ownership from training coursework, paired with live repository telemetry.
          </p>

          <div className="metrics-strip">
            <div className="metric-cell">
              <span className="metric-num">{career.displayValue}</span>
              <span className="metric-label">{career.displayLabel}</span>
            </div>
            <div className="metric-cell">
              <span className="metric-num">
                {String(career.breakdown.trainingAndCoursework.totalMonths).padStart(2, "0")} Months
              </span>
              <span className="metric-label">Training &amp; Coursework</span>
            </div>
            <div className="metric-cell">
              <span className="metric-num">{telemetry.publicReposCount}</span>
              <span className="metric-label">Public Original Repos</span>
            </div>
            <div className="metric-cell">
              <span className="metric-num">{telemetry.commitsLast30Days}</span>
              <span className="metric-label">Commits (30d Sample)</span>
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
            <span className="section-meta">{career.totalMonths} overlap-merged months</span>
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
                    <span className="badge badge-accent">{exp.payLabel}</span>
                  </div>
                </div>
                <div>
                  <h3 className="timeline-role">{exp.title}</h3>
                  <p className="timeline-desc">{exp.description}</p>
                  <ul className="spec-list" style={{ marginBottom: 14 }}>
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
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
                  <td>Gyan Netra Internships</td>
                  <td>Merged inclusive calendar months across Phase 1, Phase 2, and AI Engineer</td>
                  <td>{career.breakdown.internship.totalMonths} months</td>
                </tr>
                <tr>
                  <td>Training &amp; Coursework</td>
                  <td>Tracked separately from employment (SEED Infotech, LinuxWorld, School of AI)</td>
                  <td>{career.breakdown.trainingAndCoursework.totalMonths} months</td>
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
              <h2>Recent Public Activity</h2>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn btn-secondary btn-sm"
            >
              {refreshing ? "Refreshing..." : "Refresh Live"}
            </button>
          </div>

          <p className="spec-text" style={{ marginBottom: 18 }}>
            Source: <strong>{telemetry.source}</strong> · Updated{" "}
            {telemetry.fetchedAt.slice(0, 19).replace("T", " ")} UTC
            {telemetry.topLanguages.length > 0
              ? ` · Languages: ${telemetry.topLanguages
                  .slice(0, 5)
                  .map((l) => `${l.language} (${l.count})`)
                  .join(", ")}`
              : ""}
          </p>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Repository</th>
                  <th>Language</th>
                  <th>Last Pushed</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {telemetry.repositories.slice(0, 10).map((repo) => (
                  <tr key={repo.name}>
                    <td>
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {repo.name} ↗
                      </a>
                    </td>
                    <td>{repo.language ?? "Config"}</td>
                    <td>{repo.pushedAt.slice(0, 10)}</td>
                    <td>{repo.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                    <span className="badge">{exp.payLabel}</span>
                  </div>
                </div>
                <div>
                  <h3 className="timeline-role">{exp.title}</h3>
                  <p className="timeline-desc">{exp.description}</p>
                  <ul className="spec-list" style={{ marginBottom: 14 }}>
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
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
