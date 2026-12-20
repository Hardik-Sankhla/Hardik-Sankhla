"use client";

import { useEffect, useMemo, useState } from "react";
import { calculateElapsedClock } from "../lib/engineering";
import type {
  CareerStatistics,
  ElapsedClock,
  ExperienceEntry,
  GitHubTelemetry,
  LiveGitHubRepo,
} from "../lib/types";
import SpotlightCard from "./SpotlightCard";

type ExperienceClientProps = {
  career: CareerStatistics;
  experience: ExperienceEntry[];
  initialTelemetry: GitHubTelemetry;
};

function pad(value: number, width = 2): string {
  return String(value).padStart(width, "0");
}

function buildHeatmapDays(calendar: Record<string, number>, totalDays = 112) {
  const days: Array<{ date: string; count: number; level: number }> = [];
  const today = new Date();
  for (let i = totalDays - 1; i >= 0; i -= 1) {
    const dt = new Date(today.getTime() - i * 86_400_000);
    const iso = dt.toISOString().slice(0, 10);
    const count = calendar[iso] ?? 0;
    const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : 3;
    days.push({ date: iso, count, level });
  }
  return days;
}

export default function ExperienceClient({
  career,
  experience,
  initialTelemetry,
}: ExperienceClientProps) {
  const [telemetry, setTelemetry] = useState<GitHubTelemetry>(initialTelemetry);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialTelemetry.repositories[0]?.name ?? ""
  );
  const [clock, setClock] = useState<ElapsedClock>(() =>
    initialTelemetry.repositories[0]
      ? calculateElapsedClock(initialTelemetry.repositories[0].createdAt)
      : { days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 }
  );
  const [refreshing, setRefreshing] = useState(false);

  const selectorRepos: LiveGitHubRepo[] = useMemo(
    () => telemetry.repositories.slice(0, 8),
    [telemetry.repositories]
  );

  const selectedRepo = useMemo(
    () =>
      selectorRepos.find((r) => r.name === selectedSlug) ??
      telemetry.repositories[0] ??
      null,
    [selectorRepos, selectedSlug, telemetry.repositories]
  );

  const heatmapDays = useMemo(
    () => buildHeatmapDays(telemetry.activityCalendar),
    [telemetry.activityCalendar]
  );

  useEffect(() => {
    if (!selectedRepo) {
      return;
    }

    const update = () => {
      setClock(calculateElapsedClock(selectedRepo.createdAt));
    };
    update();

    let interval: ReturnType<typeof setInterval> | undefined = setInterval(
      update,
      1000
    );

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (interval) {
          clearInterval(interval);
          interval = undefined;
        }
      } else {
        update();
        if (!interval) {
          interval = setInterval(update, 1000);
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [selectedRepo]);

  const handleRefreshTelemetry = async () => {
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
      // Preserve existing snapshot silently on transient network error
    } finally {
      setRefreshing(false);
    }
  };

  const internshipRoles = experience.filter((e) => e.category === "internship");
  const trainingRoles = experience.filter(
    (e) => e.category === "training" || e.category === "coursework"
  );

  return (
    <>
      <section className="page-hero-section">
        <div className="container">
          <p className="label">// Engineering Chronicle</p>
          <h1 className="page-title">Experience &amp; Live Telemetry</h1>
          <p className="page-lead">
            Evidence-based engineering timeline, overlap-merged career duration, live project elapsed clocks, and
            real-time GitHub repository activity — with full calculation provenance.
          </p>
        </div>
      </section>

      <div className="divider" />

      <section id="live-clock" className="surface-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label">// Live Chronicle</p>
              <h2>Project Activity Clock</h2>
            </div>
            <span className="section-num">
              {selectedRepo ? selectedRepo.language ?? "Systems" : "00 repos"}
            </span>
          </div>

          <div className="project-selector" role="tablist" aria-label="Select repository for live clock">
            {selectorRepos.map((repo) => {
              const active = selectedRepo?.name === repo.name;
              return (
                <button
                  key={repo.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`project-selector-btn${active ? " active" : ""}`}
                  onClick={() => setSelectedSlug(repo.name)}
                >
                  <span>{repo.name}</span>
                  {repo.language ? (
                    <span className="selector-lang">{repo.language}</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="engineering-clock" role="timer" aria-live="off">
            <div className="clock-segment">
              <span className="clock-value">{pad(clock.days, 3)}</span>
              <span className="clock-label">Days</span>
            </div>
            <span className="clock-separator" aria-hidden="true">:</span>
            <div className="clock-segment">
              <span className="clock-value">{pad(clock.hours)}</span>
              <span className="clock-label">Hours</span>
            </div>
            <span className="clock-separator" aria-hidden="true">:</span>
            <div className="clock-segment">
              <span className="clock-value">{pad(clock.minutes)}</span>
              <span className="clock-label">Minutes</span>
            </div>
            <span className="clock-separator" aria-hidden="true">:</span>
            <div className="clock-segment">
              <span className="clock-value">{pad(clock.seconds)}</span>
              <span className="clock-label">Seconds</span>
            </div>
          </div>

          {selectedRepo ? (
            <div className="clock-meta-panel">
              <div className="clock-meta-title">
                <a
                  href={selectedRepo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {selectedRepo.fullName} ↗
                </a>
                <span className="system-flow-badge active">
                  Created {selectedRepo.createdAt.slice(0, 10)}
                </span>
              </div>
              <p className="project-desc" style={{ marginBottom: 0 }}>
                {selectedRepo.description} · Last pushed {selectedRepo.pushedAt.slice(0, 10)}
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <div className="divider" />

      <section id="career-summary">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label">// Verified Career Duration</p>
              <h2>Experience Breakdown</h2>
            </div>
            <span className="section-num">overlap-merged</span>
          </div>

          <div className="activity-metrics">
            <SpotlightCard className="metric-card">
              <div className="metric-value">{career.displayValue}</div>
              <div className="metric-label">{career.displayLabel}</div>
            </SpotlightCard>
            <SpotlightCard className="metric-card">
              <div className="metric-value">
                {pad(career.breakdown.trainingAndCoursework.totalMonths)} Months
              </div>
              <div className="metric-label">Training &amp; Coursework</div>
            </SpotlightCard>
            <SpotlightCard className="metric-card">
              <div className="metric-value">{career.systemsCount}</div>
              <div className="metric-label">Canonical Case Studies</div>
            </SpotlightCard>
            <SpotlightCard className="metric-card">
              <div className="metric-value">{career.activeSystems}</div>
              <div className="metric-label">Active Systems</div>
            </SpotlightCard>
          </div>

          <div className="data-provenance">
            <h3>Duration Calculation Methodology</h3>
            <div className="table-scroll">
              <table className="provenance-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Calculation Rule</th>
                    <th>Verified Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Internships (Gyan Netra)</td>
                    <td>Merged inclusive calendar months across Phase 1, Phase 2, and AI Engineer (no overlap inflation)</td>
                    <td>{career.breakdown.internship.totalMonths} months</td>
                  </tr>
                  <tr>
                    <td>Training &amp; Coursework</td>
                    <td>Tracked separately from employment (SEED Infotech, LinuxWorld, School of AI)</td>
                    <td>{career.breakdown.trainingAndCoursework.totalMonths} months</td>
                  </tr>
                  <tr>
                    <td>Canonical Systems</td>
                    <td>Verified case studies documented in /content/projects</td>
                    <td>{career.systemsCount} systems</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      <section id="github-activity" className="surface-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label">// Live Telemetry</p>
              <h2>GitHub Activity</h2>
            </div>
            <button
              type="button"
              onClick={handleRefreshTelemetry}
              disabled={refreshing}
              className="terminal-chip"
            >
              {refreshing ? "Syncing..." : "↻ Refresh Live"}
            </button>
          </div>

          <div className="activity-metrics">
            <SpotlightCard className="metric-card">
              <div className="metric-value">{telemetry.publicReposCount}</div>
              <div className="metric-label">Public Original Repos</div>
            </SpotlightCard>
            <SpotlightCard className="metric-card">
              <div className="metric-value">{telemetry.commitsLast30Days}</div>
              <div className="metric-label">Sampled Commits (30d)</div>
            </SpotlightCard>
            <SpotlightCard className="metric-card">
              <div className="metric-value">{telemetry.totalStars}</div>
              <div className="metric-label">Stars</div>
            </SpotlightCard>
            <SpotlightCard className="metric-card">
              <div className="metric-value">{telemetry.topLanguages.length}</div>
              <div className="metric-label">Primary Languages</div>
            </SpotlightCard>
          </div>

          <div className="sync-status">
            <span
              className={`sync-status-dot ${telemetry.source === "github-live" ? "ok" : "warn"}`}
              aria-hidden="true"
            />
            <span>
              Source: <strong>{telemetry.source}</strong> · Synced{" "}
              {telemetry.fetchedAt.slice(0, 19).replace("T", " ")} UTC
            </span>
            <span className="sync-langs">
              {telemetry.topLanguages
                .slice(0, 5)
                .map((item) => `${item.language} (${item.count})`)
                .join(" · ")}
            </span>
          </div>

          <div className="heatmap-panel">
            <div className="heatmap-head">
              <span className="arch-inspector-label">RECENT COMMIT CADENCE (16-WEEK SAMPLE)</span>
              <span className="arch-inspector-proto">Top 6 pushed original repos</span>
            </div>
            <div className="heatmap-grid" aria-label="Commit activity heatmap">
              {heatmapDays.map((day) => (
                <span
                  key={day.date}
                  className={`heatmap-cell level-${day.level}`}
                  title={`${day.date}: ${day.count} commit${day.count === 1 ? "" : "s"}`}
                />
              ))}
            </div>
          </div>

          {telemetry.recentCommits.length > 0 ? (
            <div className="commits-panel">
              <h3 className="commits-title">Recent Public Commits</h3>
              <ul className="commits-list">
                {telemetry.recentCommits.slice(0, 8).map((commit) => (
                  <li key={commit.sha} className="commit-row">
                    <a
                      href={commit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="commit-sha"
                    >
                      {commit.shortSha}
                    </a>
                    <span className="commit-repo">{commit.repo}</span>
                    <span className="commit-msg">{commit.message}</span>
                    <span className="commit-date">{commit.authorDate.slice(0, 10)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <div className="divider" />

      <section id="professional-timeline">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label">// Career Chronicle</p>
              <h2>Professional Timeline</h2>
            </div>
            <span className="section-num">{experience.length} entries</span>
          </div>

          <div className="timeline-section">
            <h3 className="section-category">Internships &amp; Applied Engineering</h3>
            <div className="timeline-container">
              {internshipRoles.map((exp) => (
                <div key={exp.id} className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true" />
                  <SpotlightCard className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <div className="timeline-title">{exp.title}</div>
                        <div className="timeline-org">
                          {exp.organization} · {exp.location}
                        </div>
                      </div>
                      <div className="timeline-badges">
                        <span className="system-flow-badge active">{exp.payLabel}</span>
                        <span className="timeline-period">{exp.periodLabel}</span>
                      </div>
                    </div>
                    <p className="timeline-description">{exp.description}</p>
                    {exp.highlights.length > 0 ? (
                      <ul className="timeline-highlights">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="system-tags">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="system-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-section">
            <h3 className="section-category">Industrial Training &amp; Coursework</h3>
            <div className="timeline-container">
              {trainingRoles.map((exp) => (
                <div key={exp.id} className="timeline-item">
                  <div className="timeline-marker muted" aria-hidden="true" />
                  <SpotlightCard className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <div className="timeline-title">{exp.title}</div>
                        <div className="timeline-org">
                          {exp.organization} · {exp.location}
                        </div>
                      </div>
                      <div className="timeline-badges">
                        <span className="system-flow-badge linked">{exp.payLabel}</span>
                        <span className="timeline-period">{exp.periodLabel}</span>
                      </div>
                    </div>
                    <p className="timeline-description">{exp.description}</p>
                    {exp.highlights.length > 0 ? (
                      <ul className="timeline-highlights">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="system-tags">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="system-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
