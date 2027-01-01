import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { RichText } from "../../components/RichText";
import { PROFILE_DATA, TECHNICAL_NOTES } from "../../data/portfolio";

export const metadata: Metadata = {
  title: "Technical Notes & Education",
  description:
    "Engineering notes on isolated agent sandboxes, zero-inbound-port remote tooling, async AI backends, and academic credentials.",
  alternates: {
    canonical: "/notes",
  },
};

export default function NotesIndexPage() {
  const { education, certifications } = PROFILE_DATA;

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="container">
            <p className="hero-kicker">Writing &amp; Credentials</p>
            <h1
              className="hero-title"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
            >
              Technical Notes &amp; Academic Focus
            </h1>
            <p className="hero-summary">
              Practical architecture write-ups grounded in sandbox telemetry,
              outbound-dial transport, and OpenTelemetry collector design.
            </p>
          </div>
        </section>

        <section className="section section-subtle">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">01 / Engineering Notes</p>
                <h2>Architecture Write-Ups</h2>
              </div>
              <span className="section-meta">
                {String(TECHNICAL_NOTES.length).padStart(2, "0")} notes
              </span>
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
                    <h3 className="card-title" style={{ fontSize: "1.1rem" }}>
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
                    {note.relatedSystem ? (
                      <Link
                        href={`/systems/${note.relatedSystem.slug}`}
                        className="text-link"
                      >
                        {note.relatedSystem.name} ↗
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid-2">
              <div className="card">
                <div className="card-head">
                  <span className="card-code">EDUCATION</span>
                  <span className="badge badge-accent">{education.period}</span>
                </div>
                <div>
                  <h2 className="card-title">{education.degree}</h2>
                  <p className="card-subtitle">{education.institution}</p>
                </div>
                <ul className="spec-list">
                  {education.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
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
                  <h2 className="card-title">Oracle Cloud Infrastructure</h2>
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
      </main>
      <Footer />
    </>
  );
}
