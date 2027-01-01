import Link from "next/link";
import { PROFILE_DATA } from "../data/portfolio";

type HeroProps = {
  experienceCompact: string;
  experienceLabel: string;
  systemsCount: number;
  publicReposCount: number;
  certificationsCount: number;
};

export default function Hero({
  experienceCompact,
  experienceLabel,
  systemsCount,
  publicReposCount,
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

        <div className="metrics-strip" role="region" aria-label="Verified engineering highlights">
          <div className="metric-cell">
            <span className="metric-num">{experienceCompact}</span>
            <span className="metric-label">Gyan Netra ({experienceLabel})</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">0{systemsCount}</span>
            <span className="metric-label">Featured Public Systems</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">{publicReposCount > 0 ? publicReposCount : "Live"}</span>
            <span className="metric-label">Original GitHub Repos</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">0{certificationsCount}</span>
            <span className="metric-label">Oracle Cloud AI Certs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
