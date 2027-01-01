import Link from "next/link";
import { PROFILE_DATA } from "../data/portfolio";

export default function Footer() {
  const { identity } = PROFILE_DATA;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          {identity.name} · {identity.location} · © 2027
        </span>
        <div className="footer-links">
          <a
            href={identity.personalSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Bio Site
          </a>
          <a href={identity.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href={identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <Link href="/projects">Systems</Link>
          <Link href="/notes">Notes</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
