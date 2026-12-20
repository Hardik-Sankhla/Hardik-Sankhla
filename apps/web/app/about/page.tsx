import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";

import Footer from "../../components/Footer";
import MarkdownRenderer from "../../components/MarkdownRenderer";
import Navbar from "../../components/Navbar";
import SpotlightCard from "../../components/SpotlightCard";
import profileJson from "../../generated/profile.json";
import { parseMarkdownBlocks } from "../../lib/markdown";
import type { ProfileData } from "../../lib/types";

export const metadata: Metadata = {
  title: "About",
  description:
    "Complete professional profile: engineering philosophy, verified experience, education, skill tiers, and Oracle Cloud AI certifications.",
  keywords: ["about", "AI systems engineer", "Hardik Sankhla", "Oracle AI certifications"],
};

const profile = profileJson as ProfileData;

function readAboutMarkdown(): string {
  const filePath = path.resolve(process.cwd(), "../../content/about.md");
  return fs.readFileSync(filePath, "utf-8");
}

export default function AboutPage() {
  const raw = readAboutMarkdown();
  const blocks = parseMarkdownBlocks(raw);
  const { identity, education, experience, skillGroups, certifications, currentlyBuilding } = profile;

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero-section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="label">// Profile &amp; Credentials</p>
                <h2>{identity.name}</h2>
              </div>
              <span className="section-num">{identity.location}</span>
            </div>

            <div className="about-prose">
              <MarkdownRenderer blocks={blocks} />
            </div>

            <div className="tag-row" style={{ marginTop: 20 }}>
              {identity.interests.map((interest) => (
                <span key={interest} className="tag">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        <section className="surface-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="label">// 01 — Education &amp; Credentials</p>
                <h2>Academic &amp; Certifications</h2>
              </div>
              <span className="section-num">{certifications.length} certs</span>
            </div>

            <div className="systems-grid systems-grid-2x2" style={{ marginTop: 28 }}>
              <SpotlightCard className="system-card">
                <div className="system-card-top">
                  <span className="system-icon">EDU_01</span>
                  <span className="system-flow-badge linked">{education.period}</span>
                </div>
                <div className="system-title">{education.degree}</div>
                <p className="system-desc">{education.institution}</p>
                <p className="system-desc" style={{ marginTop: 8 }}>
                  {education.status}
                </p>
                <p className="arch-inspector-proto" style={{ marginTop: 12 }}>
                  Roll: {education.rollNumber} · Enrollment: {education.enrollmentNumber}
                </p>
                <div className="system-tags">
                  {education.coursework.map((course) => (
                    <span key={course} className="system-tag">
                      {course}
                    </span>
                  ))}
                </div>
              </SpotlightCard>

              <SpotlightCard className="system-card">
                <div className="system-card-top">
                  <span className="system-icon">CRT_01..04</span>
                  <span className="system-flow-badge active">Verified</span>
                </div>
                <div className="system-title">Oracle Cloud Infrastructure Certifications</div>
                <ul className="timeline-highlights" style={{ marginTop: 12 }}>
                  {certifications.map((cert) => (
                    <li key={cert.code}>
                      <strong>{cert.name}</strong> — {cert.issuer} ({cert.code})
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>
          </div>
        </section>

        <div className="divider" />

        <section>
          <div className="container">
            <div className="section-header">
              <div>
                <p className="label">// 02 — Technical Ecosystem</p>
                <h2>Categorized Skill Matrix</h2>
              </div>
              <span className="section-num">{skillGroups.length} modules</span>
            </div>

            <div className="systems-grid" style={{ marginTop: 28 }}>
              {skillGroups.map((group) => (
                <SpotlightCard key={group.id} className="system-card">
                  <div className="system-card-top">
                    <span className="system-icon">MOD_{group.id.slice(0, 2)}</span>
                    <span className="system-flow-badge">{group.tier}</span>
                  </div>
                  <div className="system-title">{group.category}</div>
                  <div className="system-tags">
                    {group.skills.map((skill) => (
                      <span key={skill} className="system-tag">
                        {skill}
                      </span>
                    ))}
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
                <p className="label">// 03 — Active Initiatives</p>
                <h2>Currently Building &amp; Experience</h2>
              </div>
              <Link href="/experience" className="project-link">
                Full Chronicle →
              </Link>
            </div>

            <div className="systems-grid" style={{ marginTop: 28 }}>
              {currentlyBuilding.map((item, idx) => (
                <SpotlightCard key={item.title} className="system-card">
                  <div className="system-card-top">
                    <span className="system-icon">BLD_0{idx + 1}</span>
                    <span className="system-flow-badge active">In Progress</span>
                  </div>
                  <div className="system-title">{item.title}</div>
                  <p className="system-desc">{item.focus}</p>
                  <div className="system-tags">
                    {item.stack.map((tech) => (
                      <span key={tech} className="system-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div className="data-provenance" style={{ marginTop: 28 }}>
              <h3>Experience Summary ({experience.length} Verified Entries)</h3>
              <div className="table-scroll">
                <table className="provenance-table">
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Role</th>
                      <th>Organization</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {experience.map((exp) => (
                      <tr key={exp.id}>
                        <td>{exp.periodLabel}</td>
                        <td>{exp.title}</td>
                        <td>{exp.organization}</td>
                        <td>{exp.payLabel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="project-links" style={{ marginTop: 28 }}>
              <Link href="/experience" className="btn">
                View Live Engineering Chronicle →
              </Link>
              <Link href="/projects" className="btn btn-ghost">
                All Projects →
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Get In Touch →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
