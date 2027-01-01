import Link from "next/link";
import { FEATURED_SYSTEMS, SECONDARY_REPOS } from "../data/portfolio";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function SystemsSection() {
  return (
    <section id="systems" className="section section-subtle">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">01 / Featured Systems &amp; Case Studies</p>
            <h2>Verified Open-Source Systems</h2>
          </div>
          <Link href="/projects" className="text-link">
            Full Repository Index →
          </Link>
        </div>

        <div className="grid-2">
          {FEATURED_SYSTEMS.map((sys) => (
            <article key={sys.slug} className="card">
              <div className="card-head">
                <div>
                  <span className="card-code">
                    {sys.code} · {sys.language}
                  </span>
                  <h3 className="card-title">{sys.name}</h3>
                  <p className="card-subtitle">{sys.subtitle}</p>
                </div>
                <span className="badge badge-accent">{sys.license}</span>
              </div>

              <ArchitectureDiagram title={sys.name} spec={sys.diagram} />

              <div className="spec-block">
                <span className="spec-label">Problem</span>
                <p className="spec-text">{sys.problem}</p>
              </div>

              <div className="spec-block">
                <span className="spec-label">Architecture</span>
                <ul className="spec-list">
                  {sys.architecture.slice(0, 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="spec-block">
                <span className="spec-label">Verification</span>
                <p className="spec-text">{sys.verification[0]}</p>
              </div>

              <div className="tag-list">
                {sys.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="card-links">
                <Link href={`/systems/${sys.slug}`} className="text-link">
                  System Case Study →
                </Link>
                <a
                  href={sys.repoUrl}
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

        <div style={{ marginTop: 28 }}>
          <div className="grid-3">
            {SECONDARY_REPOS.map((repo) => (
              <div key={repo.name} className="card">
                <div className="card-head">
                  <span className="card-code">{repo.language}</span>
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Repo ↗
                  </a>
                </div>
                <div>
                  <h3 className="card-title" style={{ fontSize: "1.05rem" }}>
                    {repo.name}
                  </h3>
                  <p className="card-subtitle">{repo.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
