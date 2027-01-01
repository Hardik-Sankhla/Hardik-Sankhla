"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home", match: "/" },
  { href: "/projects", label: "Systems", match: "/systems" },
  { href: "/experience", label: "Experience", match: "/experience" },
  { href: "/notes", label: "Notes", match: "/notes" },
  { href: "/contact", label: "Contact", match: "/contact" },
] as const;

function isRouteActive(pathname: string, match: string): boolean {
  if (match === "/") {
    return pathname === "/";
  }
  if (match === "/systems") {
    return pathname.startsWith("/systems") || pathname.startsWith("/projects");
  }
  return pathname.startsWith(match);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";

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
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(pathname, item.match);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={active ? "active" : undefined}
                    aria-current={active ? "page" : undefined}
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
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(pathname, item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={closeNav}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
