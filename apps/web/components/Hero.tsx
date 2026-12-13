"use client";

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

export default function Hero() {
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
          <p className="hero-meta">// v1.0.0 · AI Systems Engineer · India</p>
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
            <a
              href="#contact"
              className="btn btn-ghost btn-magnetic"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              Get In Touch
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-n">3+</span>
              <span className="stat-l">Years</span>
            </div>
            <div className="stat">
              <span className="stat-n">12+</span>
              <span className="stat-l">Systems</span>
            </div>
            <div className="stat">
              <span className="stat-n">∞</span>
              <span className="stat-l">Iterations</span>
            </div>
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
