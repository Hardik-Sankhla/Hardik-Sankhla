import Link from "next/link";
import { PROFILE_DATA } from "../data/portfolio";
import CopyEmailButton from "./CopyEmailButton";

export default function Contact() {
  const { identity } = PROFILE_DATA;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">04 / Contact</p>
            <h2>Direct Channels</h2>
          </div>
          <Link href="/contact" className="text-link">
            Inquiry Composer &amp; Channels →
          </Link>
        </div>

        <div className="grid-2">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <p className="spec-text" style={{ fontSize: "0.98rem" }}>
              Open to AI systems engineering roles, evaluation &amp; sandbox
              infrastructure work, and backend LLM engineering collaborations.
            </p>

            <div className="btn-row">
              <Link href="/contact" className="btn">
                Open Inquiry Composer →
              </Link>
              <CopyEmailButton email={identity.email} />
              <a href={`mailto:${identity.email}`} className="btn btn-secondary">
                Email Directly ↗
              </a>
            </div>
          </div>

          <div className="contact-list">
            <a href={`mailto:${identity.email}`} className="contact-item">
              <span className="contact-k">EMAIL</span>
              <span className="contact-v">{identity.email}</span>
            </a>
            <a
              href={identity.personalSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-k">MINIMAL BIO SITE</span>
              <span className="contact-v">
                hardik-sankhla.github.io/Hardik-Sankhla ↗
              </span>
            </a>
            <a
              href={identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-k">GITHUB</span>
              <span className="contact-v">github.com/Hardik-Sankhla ↗</span>
            </a>
            <a
              href={identity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-k">LINKEDIN</span>
              <span className="contact-v">linkedin.com/in/hardik-sankhla ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
