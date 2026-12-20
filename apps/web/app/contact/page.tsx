import type { Metadata } from "next";
import ContactForm from "../../components/ContactForm";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import SpotlightCard from "../../components/SpotlightCard";
import profileJson from "../../generated/profile.json";
import type { ProfileData } from "../../lib/types";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Hardik Sankhla for AI systems engineering roles, LLM infrastructure consulting, and technical collaborations.",
  keywords: ["contact", "AI systems engineer", "Hardik Sankhla", "ML consulting"],
};

const profile = profileJson as ProfileData;

export default function ContactPage() {
  const { identity } = profile;
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();

  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero-section">
          <div className="container">
            <p className="label">// Contact</p>
            <h1 className="page-title">Get In Touch</h1>
            <p className="page-lead">
              Open to full-time AI/ML engineering roles, LLM systems architecture consulting, and applied systems
              research collaborations.
            </p>
          </div>
        </section>

        <div className="divider" />

        <section className="surface-alt">
          <div className="container">
            <div className="contact-grid" style={{ marginTop: 0 }}>
              <div>
                <div className="section-header" style={{ marginBottom: 24 }}>
                  <div>
                    <p className="label">// Channels</p>
                    <h2>Direct Links</h2>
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

                <SpotlightCard className="system-card" style={{ marginTop: 24 }}>
                  <div className="system-icon">SLA · RESPONSE TIME</div>
                  <div className="system-title">24–48 Hours ({identity.timezone})</div>
                  <p className="system-desc">
                    Based in {identity.location}. For time-sensitive engineering inquiries, include &ldquo;URGENT&rdquo; in
                    your message subject.
                  </p>
                </SpotlightCard>

                <SpotlightCard className="system-card" style={{ marginTop: 16 }}>
                  <div className="system-icon">SYNC · SCHEDULE A CALL</div>
                  <div className="system-title">Technical Discovery &amp; Architecture Review</div>
                  <p className="system-desc" style={{ marginBottom: 16 }}>
                    30-min discovery call, 60-min technical consultation, or 90-min architecture review via Google Meet.
                  </p>
                  {bookingUrl ? (
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                    >
                      Book a Meeting →
                    </a>
                  ) : (
                    <a
                      href={`mailto:${identity.email}?subject=Meeting%20Request`}
                      className="btn btn-ghost"
                    >
                      Request Slot via Email →
                    </a>
                  )}
                </SpotlightCard>
              </div>

              <div>
                <div className="section-header" style={{ marginBottom: 24 }}>
                  <div>
                    <p className="label">// Message</p>
                    <h2>Send a Message</h2>
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
