import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import Navbar from "../../../components/Navbar";
import { TECHNICAL_NOTES } from "../../../data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return TECHNICAL_NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = TECHNICAL_NOTES.find((item) => item.slug === slug);
  if (!note) {
    return { title: "Technical Note" };
  }
  return {
    title: note.title,
    description: note.summary,
  };
}

export default async function NoteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const note = TECHNICAL_NOTES.find((item) => item.slug === slug);

  if (!note) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="container">
            <p className="hero-kicker">
              {note.code} · {note.category} · {note.readingTime}
            </p>
            <h1 className="hero-title" style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>
              {note.title}
            </h1>
            <p className="hero-summary">{note.summary}</p>
            <Link href="/notes" className="text-link">
              ← Back to All Notes
            </Link>
          </div>
        </section>

        <section className="section section-subtle">
          <div className="container" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {note.sections.map((section) => (
              <article key={section.heading} className="card">
                <h2 className="card-title">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="spec-text" style={{ fontSize: "0.96rem" }}>
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="spec-list">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
