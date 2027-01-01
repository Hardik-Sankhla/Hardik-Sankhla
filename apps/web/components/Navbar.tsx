"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: pathname === "/" ? "#systems" : "/projects", label: "Systems", match: "/systems" },
    { href: "/experience", label: "Experience", match: "/experience" },
    { href: "/notes", label: "Notes", match: "/notes" },
    { href: "/contact", label: "Contact", match: "/contact" },
  ];

  const closeNav = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand-mark" onClick={closeNav}>
          <span className="brand-dot" aria-hidden="true" />
          <span>HARDIK_SANKHLA</span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {links.map((item) => {
              const isActive =
                item.match === "/systems"
                  ? pathname.startsWith("/systems") || pathname.startsWith("/projects")
                  : pathname.startsWith(item.match);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={isActive ? "active" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-drawer${open ? " open" : ""}`}>
        <div className="container mobile-drawer-inner">
          <Link href="/" onClick={closeNav}>
            Home
          </Link>
          <Link href="/projects" onClick={closeNav}>
            Systems
          </Link>
          <Link href="/experience" onClick={closeNav}>
            Experience
          </Link>
          <Link href="/notes" onClick={closeNav}>
            Notes
          </Link>
          <Link href="/contact" onClick={closeNav}>
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
