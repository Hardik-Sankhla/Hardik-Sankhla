import Link from "next/link";
import { FEATURED_SYSTEMS } from "../data/portfolio";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { RichText } from "./RichText";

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
            Full Systems Index →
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
                <p className="spec-text">
                  <RichText text={sys.problem} />
                </p>
              </div>

              <div className="spec-block">
                <span className="spec-label">Architecture</span>
                <ul className="spec-list">
                  {sys.architecture.slice(0, 2).map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="spec-block">
                <span className="spec-label">Verification</span>
                <p className="spec-text">
                  <RichText text={sys.verification[0]} />
                </p>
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
      </div>
    </section>
  );
}
