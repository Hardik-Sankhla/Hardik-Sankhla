import Link from "next/link";
import profileJson from "../generated/profile.json";
import type { ProfileData } from "../lib/types";

const profile = profileJson as ProfileData;

function TagRow({ items }: { items: string[] }) {
  return (
    <div className="tag-row">
      {items.map((item) => (
        <span key={item} className="tag">
          {item}
        </span>
      ))}
    </div>
  );
}

export default function About() {
  const highlightedGroups = profile.skillGroups.slice(0, 4);

  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <p className="label">// 01 — About</p>
            <h2>
              Not a developer.
              <br />
              <em>An architect</em>
              <br />
              of intelligence.
            </h2>
            <p>
              I specialize in the unglamorous, high-leverage work: designing ML systems that run reliably at scale.
              Vector databases, retrieval pipelines, agent loops, evaluation frameworks.
            </p>
            <p>{profile.identity.philosophy}</p>
            <div className="about-actions">
              <Link href="/about" className="btn btn-ghost">
                Full Profile &amp; Credentials →
              </Link>
            </div>
          </div>
          <div className="about-right">
            {highlightedGroups.map((group) => (
              <div key={group.id}>
                <div className="about-right-label">
                  {group.category} · <span>{group.tier}</span>
                </div>
                <TagRow items={group.skills} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
