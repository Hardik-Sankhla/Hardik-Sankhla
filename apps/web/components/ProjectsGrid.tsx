"use client";

import Link from "next/link";
import SpotlightCard from "./SpotlightCard";

type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  status?: string;
};

type ProjectsGridProps = {
  projects: Project[];
};

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const year = new Date().getFullYear();

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="label">// 03 — Work</p>
            <h2>Selected Projects</h2>
          </div>
          <span className="section-num">{String(projects.length).padStart(2, "0")} projects</span>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <SpotlightCard key={project.slug} className="project-card">
              <div className="project-card-head">
                <div className="project-num">
                  PRJ_{String(index + 1).padStart(2, "0")} / {year}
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
                <a
                  href={`https://github.com/Hardik-Sankhla/Hardik-Sankhla/blob/main/content/projects/${project.slug}.md`}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub →
                </a>
                <Link href={`/projects/${project.slug}`} className="project-link">
                  Case Study →
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
