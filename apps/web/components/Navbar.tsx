"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const hrefs = {
    about: "/about",
    systems: pathname === "/" ? "#systems" : "/#systems",
    projects: "/projects",
    experience: "/experience",
    guides: "/guides",
    contact: "/contact",
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) {
        setOpen(false);
      }
    };

    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const drawer = document.getElementById("navDrawer");
      const button = document.querySelector(".nav-menu-btn");

      if (!drawer || !button) {
        return;
      }

      if (open && !drawer.contains(target) && !button.contains(target)) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("click", onDocumentClick);

    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onDocumentClick);
    };
  }, [open]);

  const closeNav = () => setOpen(false);

  return (
    <>
      <nav>
        <div className="nav-inner">
          <Link href="/" className="nav-logo" aria-label="Go to homepage" onClick={closeNav}>
            HS_
          </Link>
          <ul className="nav-links">
            <li>
              <Link href={hrefs.about} className={pathname === "/about" ? "nav-active" : undefined}>
                About
              </Link>
            </li>
            <li>
              <a href={hrefs.systems}>Systems</a>
            </li>
            <li>
              <Link
                href={hrefs.projects}
                className={pathname.startsWith("/projects") ? "nav-active" : undefined}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href={hrefs.experience}
                className={pathname === "/experience" ? "nav-active" : undefined}
              >
                Experience
              </Link>
            </li>
            <li>
              <Link
                href={hrefs.guides}
                className={pathname.startsWith("/guides") ? "nav-active" : undefined}
              >
                Guides
              </Link>
            </li>
            <li>
              <Link
                href={hrefs.contact}
                className={pathname === "/contact" ? "nav-active" : undefined}
              >
                Contact
              </Link>
            </li>
          </ul>
          <Link href="/contact" className="nav-status" aria-label="Open contact page">
            <span className="status-dot" aria-hidden="true" />
            <span>Connect →</span>
          </Link>
          <button
            type="button"
            className="nav-menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="navDrawer"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`nav-drawer${open ? " open" : ""}`} id="navDrawer">
        <Link href="/" onClick={closeNav}>
          Home
        </Link>
        <Link href={hrefs.about} onClick={closeNav}>
          About
        </Link>
        <a href={hrefs.systems} onClick={closeNav}>
          Systems
        </a>
        <Link href={hrefs.projects} onClick={closeNav}>
          Projects
        </Link>
        <Link href={hrefs.experience} onClick={closeNav}>
          Experience
        </Link>
        <Link href={hrefs.guides} onClick={closeNav}>
          Guides
        </Link>
        <Link href={hrefs.contact} onClick={closeNav}>
          Contact
        </Link>
      </div>
    </>
  );
}
