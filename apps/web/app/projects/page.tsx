import type { Metadata } from "next";
import Link from "next/link";
import ArchitectureDiagram from "../../components/ArchitectureDiagram";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { RichText } from "../../components/RichText";
import { FEATURED_SYSTEMS, SECONDARY_REPOS } from "../../data/portfolio";
import { getGitHubTelemetry } from "../../lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Systems & Repositories",
  description:
    "Verified open-source AI infrastructure, agent sandbox tooling, from-scratch LLM research, and observability platforms.",
  alternates: {
    canonical: "/projects",
  },
};

export default async function ProjectsPage() {
  const telemetry = await getGitHubTelemetry();
  const repoPushMap = new Map(
    telemetry.repositories.map((repo) => [repo.name.toLowerCase(), repo])
  );

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="container">
            <p className="hero-kicker">Systems Index</p>
            <h1
              className="hero-title"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
            >
              Open-Source Systems &amp; Repositories
            </h1>
            <p className="hero-summary">
              Curated open-source engineering systems inspected directly against
              source code and runtime documentation — filtered to keep signal
              clean.
            </p>
          </div>
        </section>

        <section className="section section-subtle">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">01 / Core Systems</p>
                <h2>Architecture Deep-Dives</h2>
              </div>
              <span className="section-meta">
                {String(FEATURED_SYSTEMS.length).padStart(2, "0")} systems
              </span>
            </div>

            <div className="grid-2">
              {FEATURED_SYSTEMS.map((sys) => {
                const live = repoPushMap.get(sys.repoName.toLowerCase());
                return (
                  <article key={sys.slug} className="card">
                    <div className="card-head">
                      <div>
                        <span className="card-code">
                          {sys.code} · {sys.language}
                          {live ? ` · Pushed ${live.pushedAt.slice(0, 10)}` : ""}
                        </span>
                        <h3 className="card-title">{sys.name}</h3>
                        <p className="card-subtitle">{sys.subtitle}</p>
                      </div>
                      <span className="badge badge-accent">{sys.license}</span>
                    </div>
                    <ArchitectureDiagram title={sys.name} spec={sys.diagram} />
                    <p className="spec-text">
                      <RichText text={sys.problem} />
                    </p>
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
                );
              })}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">02 / Supporting Systems</p>
                <h2>Additional Curated Repositories</h2>
              </div>
              <span className="section-meta">
                {String(telemetry.publicReposCount).padStart(2, "0")} curated
                total
              </span>
            </div>

            <div className="grid-3">
              {SECONDARY_REPOS.map((repo) => {
                const live = repoPushMap.get(repo.name.toLowerCase());
                return (
                  <article key={repo.name} className="card">
                    <div className="card-head">
                      <span className="card-code">
                        {repo.language}
                        {live ? ` · ${live.pushedAt.slice(0, 10)}` : ""}
                      </span>
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        GitHub ↗
                      </a>
                    </div>
                    <div>
                      <h3 className="card-title" style={{ fontSize: "1.05rem" }}>
                        {repo.name}
                      </h3>
                      <p className="card-subtitle">{repo.summary}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
