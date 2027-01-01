import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "Requested portfolio route could not be found.",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="section">
          <div className="container">
            <div className="card" style={{ maxWidth: 680 }}>
              <span className="card-code">HTTP 404 · NOT FOUND</span>
              <h1
                className="hero-title"
                style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)", marginBottom: 4 }}
              >
                Route not found.
              </h1>
              <p className="spec-text" style={{ fontSize: "0.98rem" }}>
                This path does not exist or moved during the portfolio upgrade.
                Jump back to the core systems, experience chronicle, or home
                overview.
              </p>
              <div className="btn-row" style={{ marginTop: 8 }}>
                <Link href="/" className="btn">
                  Back to Home →
                </Link>
                <Link href="/projects" className="btn btn-secondary">
                  Systems Index
                </Link>
                <Link href="/experience" className="btn btn-secondary">
                  Experience
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
