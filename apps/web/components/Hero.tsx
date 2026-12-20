"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

const ECG_PATH =
  "M 0 14 L 38 14 L 44 8 L 49 20 L 55 3 L 61 23 L 66 14 L 116 14 L 122 9 L 127 19 L 133 4 L 139 22 L 144 14 L 194 14 L 200 8 L 205 20 L 211 4 L 217 22 L 222 14 L 260 14";

function handleMagneticMove(e: MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
  const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
  el.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
  el.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
}

function handleMagneticLeave(e: MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--mag-x", "0px");
  el.style.setProperty("--mag-y", "0px");
}

type HeroProps = {
  experienceCompact?: string;
  experienceLabel?: string;
  systemsCount?: number;
  publicReposCount?: number;
};

export default function Hero({
  experienceCompact = "16 Mos",
  experienceLabel = "Verified Internships",
  systemsCount = 5,
  publicReposCount,
}: HeroProps) {
  return (
    <section id="hero">
      <div className="hero-image-layer" aria-hidden="true">
        <img
          src="/assets/images/hero-background.webp"
          alt=""
          width={900}
          height={879}
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="container">
        <div className="hero-content">
          <p className="hero-meta">// AI Systems Engineer · Jodhpur, India · UTC+5:30</p>
          <h1 className="hero-name">
            Hardik
            <br />
            <span>Sankhla</span>
          </h1>
          <p className="hero-role">
            — Building Systems That Think
            <span className="hero-role-cursor" aria-hidden="true" />
          </p>
          <p className="hero-desc">
            I design and build autonomous ML infrastructure — from LLM pipelines to agent architectures. Not wrappers.
            Not demos. Production systems that scale.
          </p>
          <div className="hero-cta">
            <a
              href="#projects"
              className="btn btn-magnetic"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              View Work
            </a>
            <Link
              href="/experience"
              className="btn btn-ghost btn-magnetic"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              Engineering Chronicle
            </Link>
          </div>
          <div className="hero-stats" role="region" aria-label="Verified engineering highlights">
            <Link
              href="/experience"
              className="stat stat-link"
              aria-label="View verified career duration and engineering chronicle"
            >
              <span className="stat-n">{experienceCompact}</span>
              <span className="stat-l">{experienceLabel}</span>
            </Link>
            <a
              href="#projects"
              className="stat stat-link"
              aria-label="View canonical production case studies"
            >
              <span className="stat-n">{systemsCount}+</span>
              <span className="stat-l">Case Studies</span>
            </a>
            <Link
              href="/experience#github-activity"
              className="stat stat-link"
              aria-label="View live GitHub repository telemetry"
            >
              <span className="stat-n">
                {publicReposCount && publicReposCount > 0 ? `${publicReposCount}` : "Live"}
              </span>
              <span className="stat-l">
                {publicReposCount && publicReposCount > 0 ? "Public Repos" : "GitHub Sync"}
              </span>
            </Link>
          </div>

          <div className="hero-telemetry" aria-label="Live architectural telemetry summary">
            <div className="hero-telemetry-head">
              <span className="hero-telemetry-title">
                <span className="status-dot" aria-hidden="true" />
                TELEMETRY PULSE
              </span>
              <span className="hero-telemetry-metrics">
                p99: <strong>42ms</strong> · OTEL: <strong>ACTIVE</strong> · EVAL GATE: <strong>PASS</strong>
              </span>
            </div>
            <svg
              className="hero-telemetry-wave"
              viewBox="0 0 260 26"
              width="260"
              height="26"
              aria-hidden="true"
            >
              <line x1="0" y1="14" x2="260" y2="14" className="wave-baseline" />
              <path d={ECG_PATH} className="wave-track" />
              <path d={ECG_PATH} className="wave-pulse" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
