"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function syncThemeMeta(next: Theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "light" ? "#fafaf8" : "#0a0b0d");
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    setTheme(current);
    syncThemeMeta(current);
  }, []);

  const toggle = () => {
    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    const next: Theme = current === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    syncThemeMeta(next);
    try {
      localStorage.setItem("hs-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-btn"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <span className="theme-show-dark" aria-hidden="true">
        ☀ Light
      </span>
      <span className="theme-show-light" aria-hidden="true">
        ☾ Dark
      </span>
    </button>
  );
}
