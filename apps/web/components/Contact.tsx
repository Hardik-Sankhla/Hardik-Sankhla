import Link from "next/link";
import profileJson from "../generated/profile.json";
import type { ProfileData } from "../lib/types";
import ContactForm from "./ContactForm";

const profile = profileJson as ProfileData;

export default function Contact() {
  const { identity } = profile;

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left">
            <p className="label">// 05 — Contact</p>
            <h2>
              Let&apos;s build
              <br />
              <span>something real.</span>
            </h2>
            <p>
              Open to research collaborations, full-time roles, and consulting on ML infrastructure problems. If
              you&apos;re building something ambitious, reach out.
            </p>
            <div className="contact-left-cta">
              <Link href="/contact" className="btn btn-ghost">
                Dedicated Contact &amp; Booking Page →
              </Link>
            </div>
          </div>
          <div className="contact-links">
            <a href={`mailto:${identity.email}`} className="contact-link">
              <span className="cl-icon">EMAIL</span>
              <span className="cl-text">{identity.email}</span>
              <span className="cl-arrow">→</span>
            </a>
            <a
              href={identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="cl-icon">GITHUB</span>
              <span className="cl-text">github.com/Hardik-Sankhla</span>
              <span className="cl-arrow">→</span>
            </a>
            <a
              href={identity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="cl-icon">LINKEDIN</span>
              <span className="cl-text">linkedin.com/in/hardik-sankhla</span>
              <span className="cl-arrow">→</span>
            </a>
            <a
              href={identity.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="cl-icon">PORTFOLIO</span>
              <span className="cl-text">hardik-sankhla.vercel.app</span>
              <span className="cl-arrow">→</span>
            </a>
          </div>
        </div>
        <div className="contact-form-section">
          <div className="contact-form-header">
            <p className="label">// Direct Relay</p>
            <h3 className="form-title">Send a message directly</h3>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
