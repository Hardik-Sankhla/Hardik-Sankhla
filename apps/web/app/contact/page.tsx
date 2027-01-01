import type { Metadata } from "next";
import ContactForm from "../../components/ContactForm";
import CopyEmailButton from "../../components/CopyEmailButton";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { PROFILE_DATA } from "../../data/portfolio";
import { isContactDeliveryConfigured } from "../../lib/contact";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Hardik Sankhla for AI systems engineering roles, evaluation infrastructure, and backend collaborations.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const { identity } = PROFILE_DATA;
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  const isDeliveryConfigured = isContactDeliveryConfigured();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="container">
            <p className="hero-kicker">Contact</p>
            <h1
              className="hero-title"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
            >
              Get In Touch
            </h1>
            <p className="hero-summary">
              Open to AI systems engineering roles, evaluation &amp; sandbox
              infrastructure work, and backend LLM engineering collaborations.
            </p>
          </div>
        </section>

        <section className="section section-subtle">
          <div className="container">
            <div className="contact-layout">
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div className="btn-row">
                  <CopyEmailButton email={identity.email} />
                  {bookingUrl ? (
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      Book a Meeting ↗
                    </a>
                  ) : (
                    <a
                      href={`mailto:${identity.email}?subject=Engineering%20Inquiry`}
                      className="btn btn-secondary"
                    >
                      Email Directly ↗
                    </a>
                  )}
                </div>

                <div className="contact-list">
                  <a href={`mailto:${identity.email}`} className="contact-item">
                    <span className="contact-k">EMAIL</span>
                    <span className="contact-v">{identity.email}</span>
                  </a>
                  <a
                    href={identity.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item"
                  >
                    <span className="contact-k">GITHUB</span>
                    <span className="contact-v">
                      github.com/Hardik-Sankhla ↗
                    </span>
                  </a>
                  <a
                    href={identity.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item"
                  >
                    <span className="contact-k">LINKEDIN</span>
                    <span className="contact-v">
                      linkedin.com/in/hardik-sankhla ↗
                    </span>
                  </a>
                  <a
                    href={identity.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item"
                  >
                    <span className="contact-k">ENGINEERING PORTFOLIO</span>
                    <span className="contact-v">hardik-sankhla.vercel.app</span>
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
                </div>

                <div className="card">
                  <span className="spec-label">Response Window</span>
                  <p className="spec-text">
                    Typically 24–48 hours ({identity.location} ·{" "}
                    {identity.timezone}).
                  </p>
                </div>
              </div>

              <ContactForm
                isDeliveryConfigured={isDeliveryConfigured}
                recipientEmail={identity.email}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
