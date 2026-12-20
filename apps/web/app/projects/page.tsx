import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import SpotlightCard from "../../components/SpotlightCard";
import { readContentCollection } from "../../lib/content";
import { getGitHubTelemetry } from "../../lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Tier 1 canonical engineering case studies and Tier 2 live public GitHub repositories across LLM systems, agents, and MLOps.",
  keywords: ["AI projects", "ML case studies", "system architecture", "MLOps", "engineering portfolio"],
};

export default async function ProjectsPage() {
  const projects = readContentCollection("projects");
  const telemetry = await getGitHubTelemetry();
  const publicRepos = telemetry.repositories.slice(0, 8);

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero-section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="label">// 06 — Tier 1 Case Studies</p>
                <h2>Canonical Engineering Projects</h2>
              </div>
              <span className="section-num">{String(projects.length).padStart(2, "0")} total</span>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <SpotlightCard key={project.slug} className="project-card">
                  <div className="project-card-head">
                    <div className="project-num">
                      PRJ_{String(index + 1).padStart(2, "0")} / {project.status ?? "active"}
                    </div>
                    <span className="project-status">
                      <span className="project-status-dot" aria-hidden="true" />
                      {project.status ?? "active"}
                    </span>
                  </div>
                  <div className="project-title">{project.title}</div>
                  <p className="project-desc">{project.summary}</p>
                  {project.stack.length > 0 ? (
                    <div className="project-stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="system-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <div className="project-links">
                    <Link href={`/projects/${project.slug}`} className="project-link">
                      Case Study →
                    </Link>
                    <a
                      href={`https://github.com/Hardik-Sankhla/Hardik-Sankhla/blob/main/content/projects/${project.slug}.md`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Source →
                    </a>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        <section className="surface-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="label">// Tier 2 — GitHub Public Telemetry</p>
                <h2>Open-Source &amp; Lab Repositories</h2>
              </div>
              <span className="section-num">{telemetry.publicReposCount} public</span>
            </div>

            <div className="projects-grid">
              {publicRepos.map((repo, idx) => (
                <SpotlightCard key={repo.name} className="project-card">
                  <div className="project-card-head">
                    <div className="project-num">
                      REPO_{String(idx + 1).padStart(2, "0")} · {repo.category ?? "Public"}
                    </div>
                    <span className="system-flow-badge">
                      {repo.language ?? "Code"} · ★ {repo.stars}
                    </span>
                  </div>
                  <div className="project-title">{repo.name}</div>
                  <p className="project-desc">{repo.description}</p>
                  <div className="project-links">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Repository →
                    </a>
                    <Link href="/experience" className="project-link">
                      Live Clock →
                    </Link>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div className="project-links" style={{ marginTop: 28 }}>
              <Link href="/" className="project-link">
                Home →
              </Link>
              <Link href="/experience" className="project-link">
                Engineering Chronicle →
              </Link>
              <a
                href="https://github.com/Hardik-Sankhla?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                All GitHub Repositories →
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
