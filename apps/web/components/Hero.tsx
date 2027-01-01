import Link from "next/link";
import { PROFILE_DATA } from "../data/portfolio";

type HeroProps = {
  experienceCompact: string;
  experienceLabel: string;
  systemsCount: number;
  curatedReposCount: number;
  certificationsCount: number;
};

export default function Hero({
  experienceCompact,
  experienceLabel,
  systemsCount,
  curatedReposCount,
  certificationsCount,
}: HeroProps) {
  const { identity } = PROFILE_DATA;

  return (
    <section className="hero">
      <div className="container">
        <p className="hero-kicker">
          {identity.title} · {identity.location} ({identity.timezone})
        </p>
        <h1 className="hero-title">{identity.name}</h1>
        <p className="hero-headline">{identity.headline}</p>
        <p className="hero-summary">{identity.summary}</p>

        <div className="btn-row">
          <a href="#systems" className="btn">
            Featured Systems
          </a>
          <Link href="/contact" className="btn btn-secondary">
            Contact / Resume Inquiry
          </Link>
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            GitHub ↗
          </a>
        </div>

        <div
          className="metrics-strip"
          role="region"
          aria-label="Engineering highlights"
        >
          <div className="metric-cell">
            <span className="metric-num">{experienceCompact}</span>
            <span className="metric-label">Gyan Netra ({experienceLabel})</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">
              {String(systemsCount).padStart(2, "0")}
            </span>
            <span className="metric-label">Core Open-Source Systems</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">
              {String(curatedReposCount).padStart(2, "0")}
            </span>
            <span className="metric-label">Curated Engineering Repos</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">
              {String(certificationsCount).padStart(2, "0")}
            </span>
            <span className="metric-label">OCI AI &amp; Data Certs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
