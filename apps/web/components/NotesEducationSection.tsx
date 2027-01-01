import Link from "next/link";
import { PROFILE_DATA, TECHNICAL_NOTES } from "../data/portfolio";
import { RichText } from "./RichText";

export default function NotesEducationSection() {
  const { education, certifications } = PROFILE_DATA;

  return (
    <section id="notes" className="section section-subtle">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">03 / Technical Notes &amp; Credentials</p>
            <h2>Systems Writing &amp; Academic Background</h2>
          </div>
          <Link href="/notes" className="text-link">
            All Technical Notes →
          </Link>
        </div>

        <div className="grid-3">
          {TECHNICAL_NOTES.map((note) => (
            <article key={note.slug} className="card">
              <div className="card-head">
                <span className="card-code">
                  {note.code} · {note.publishedAt}
                </span>
                <span className="badge">{note.readingTime}</span>
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: "1.08rem" }}>
                  {note.title}
                </h3>
                <p className="card-subtitle">
                  <RichText text={note.summary} />
                </p>
              </div>
              <div className="card-links">
                <Link href={`/notes/${note.slug}`} className="text-link">
                  Read Note →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="grid-2" style={{ marginTop: 24 }}>
          <div className="card">
            <div className="card-head">
              <span className="card-code">EDUCATION</span>
              <span className="badge badge-accent">{education.period}</span>
            </div>
            <div>
              <h3 className="card-title">{education.degree}</h3>
              <p className="card-subtitle">{education.institution}</p>
            </div>
            <div className="spec-block">
              <span className="spec-label">Current Engineering Focus</span>
              <ul className="spec-list">
                {education.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="tag-list">
              {education.coursework.map((course) => (
                <span key={course} className="tag">
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <span className="card-code">CERTIFICATIONS</span>
              <span className="badge">{certifications.length} OCI creds</span>
            </div>
            <div>
              <h3 className="card-title">Oracle Cloud Infrastructure</h3>
              <p className="card-subtitle">
                Credentials across Generative AI, Vector Search, and Data
                Foundations.
              </p>
            </div>
            <ul className="spec-list">
              {certifications.map((cert) => (
                <li key={cert.code}>
                  <strong>{cert.name}</strong> — {cert.issuer} ({cert.code})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
