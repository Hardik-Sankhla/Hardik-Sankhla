import type { Metadata } from "next";
import Link from "next/link";
import ArchitectureDiagram from "../../components/ArchitectureDiagram";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { FEATURED_SYSTEMS, SECONDARY_REPOS } from "../../data/portfolio";
import { getGitHubTelemetry } from "../../lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Systems & Repositories",
  description:
    "Verified open-source AI infrastructure, agent sandbox tooling, from-scratch LLM research, and observability platforms.",
};

export default async function ProjectsPage() {
  const telemetry = await getGitHubTelemetry();
  const publicRepos = telemetry.repositories.slice(0, 8);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="container">
            <p className="hero-kicker">Systems Index</p>
            <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
              Open-Source Systems &amp; Repositories
            </h1>
            <p className="hero-summary">
              Engineering systems verified directly against live GitHub repositories — zero inflated demos or placeholder case studies.
            </p>
          </div>
        </section>

        <section className="section section-subtle">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">01 / Featured Systems</p>
                <h2>Core Architecture Deep-Dives</h2>
              </div>
              <span className="section-meta">0{FEATURED_SYSTEMS.length} systems</span>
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
                  <p className="spec-text">{sys.problem}</p>
                  <div className="tag-list">
                    {sys.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="card-links">
                    <Link href={`/systems/${sys.slug}`} className="text-link">
                      Case Study →
                    </Link>
                    <a
                      href={sys.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">02 / Additional Systems</p>
                <h2>Supporting Tooling &amp; Live GitHub Feed</h2>
              </div>
              <span className="section-meta">{telemetry.publicReposCount} public repos</span>
            </div>

            <div className="grid-3" style={{ marginBottom: 24 }}>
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
                  {publicRepos.map((repo) => (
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
                      <td>{repo.language ?? "Code"}</td>
                      <td>{repo.pushedAt.slice(0, 10)}</td>
                      <td>{repo.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
