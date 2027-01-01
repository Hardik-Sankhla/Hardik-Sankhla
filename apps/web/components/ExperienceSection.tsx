import Link from "next/link";
import { PROFILE_DATA } from "../data/portfolio";

export default function ExperienceSection() {
  const gyanNetra = PROFILE_DATA.experience.filter(
    (entry) => entry.category === "internship"
  );
  const foundational = PROFILE_DATA.experience.filter(
    (entry) => entry.category !== "internship"
  );

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">02 / Engineering Experience</p>
            <h2>Production Systems &amp; Internships</h2>
          </div>
          <Link href="/experience" className="text-link">
            Full Chronicle &amp; Live Telemetry →
          </Link>
        </div>

        <div className="timeline">
          {gyanNetra.map((exp) => (
            <article key={exp.id} className="timeline-row">
              <div>
                <div className="timeline-period">{exp.periodLabel}</div>
                <div className="timeline-org">{exp.organization}</div>
                <div style={{ marginTop: 8 }}>
                  <span className="badge badge-accent">{exp.payLabel}</span>
                </div>
              </div>

              <div>
                <h3 className="timeline-role">{exp.title}</h3>
                <p className="timeline-desc">{exp.description}</p>
                <ul className="spec-list" style={{ marginBottom: 14 }}>
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tag-list">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 24 }} className="grid-3">
          {foundational.slice(0, 3).map((exp) => (
            <div key={exp.id} className="card">
              <div className="card-head">
                <span className="card-code">{exp.periodLabel}</span>
                <span className="badge">{exp.payLabel}</span>
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: "1.02rem" }}>
                  {exp.title}
                </h3>
                <p className="card-subtitle">{exp.organization}</p>
              </div>
              <p className="spec-text">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
