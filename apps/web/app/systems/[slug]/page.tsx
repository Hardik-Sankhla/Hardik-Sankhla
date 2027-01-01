import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureDiagram from "../../../components/ArchitectureDiagram";
import Footer from "../../../components/Footer";
import Navbar from "../../../components/Navbar";
import { RichText } from "../../../components/RichText";
import { FEATURED_SYSTEMS, TECHNICAL_NOTES } from "../../../data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return FEATURED_SYSTEMS.map((sys) => ({ slug: sys.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sys = FEATURED_SYSTEMS.find((item) => item.slug === slug);
  if (!sys) {
    return { title: "System" };
  }
  return {
    title: sys.name,
    description: `${sys.subtitle} — ${sys.problem}`,
    alternates: {
      canonical: `/systems/${sys.slug}`,
    },
  };
}

export default async function SystemDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const sys = FEATURED_SYSTEMS.find((item) => item.slug === slug);

  if (!sys) {
    notFound();
  }

  const relatedNote = TECHNICAL_NOTES.find(
    (note) => note.relatedSystem?.slug === sys.slug
  );

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="container">
            <p className="hero-kicker">
              {sys.code} · {sys.language} · {sys.license}
            </p>
            <h1
              className="hero-title"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
            >
              {sys.name}
            </h1>
            <p className="hero-headline">{sys.subtitle}</p>
            <div className="btn-row">
              <a
                href={sys.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                View on GitHub ↗
              </a>
              {relatedNote ? (
                <Link
                  href={`/notes/${relatedNote.slug}`}
                  className="btn btn-secondary"
                >
                  Read Architecture Note →
                </Link>
              ) : null}
              <Link href="/projects" className="btn btn-secondary">
                All Systems
              </Link>
            </div>
          </div>
        </section>

        <section className="section section-subtle">
          <div
            className="container"
            style={{ display: "flex", flexDirection: "column", gap: 24 }}
          >
            <ArchitectureDiagram title={sys.name} spec={sys.diagram} />

            <div className="card">
              <span className="spec-label">01 / Problem Statement</span>
              <p className="spec-text" style={{ fontSize: "1rem" }}>
                <RichText text={sys.problem} />
              </p>
            </div>

            <div className="card">
              <span className="spec-label">02 / System Architecture</span>
              <ul className="spec-list">
                {sys.architecture.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="spec-label">03 / {sys.quickStart.label}</span>
              <div className="code-block-wrap">
                <pre className="code-block">
                  <code>{sys.quickStart.code}</code>
                </pre>
              </div>
            </div>

            <div className="card">
              <span className="spec-label">
                04 / {sys.telemetryArtifact.label}
              </span>
              <div className="code-block-wrap">
                <pre className="code-block">
                  <code>{sys.telemetryArtifact.code}</code>
                </pre>
              </div>
            </div>

            <div className="card">
              <span className="spec-label">05 / Verification &amp; Scope</span>
              <ul className="spec-list">
                {sys.verification.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="spec-label">
                06 / Architectural Tradeoffs &amp; Boundaries
              </span>
              <ul className="spec-list">
                {sys.tradeoffs.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="spec-label">07 / Implementation Stack</span>
              <div className="tag-list">
                {sys.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
