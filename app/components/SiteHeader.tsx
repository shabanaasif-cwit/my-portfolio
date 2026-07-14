"use client";

import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/skills", label: "Skills" },
  { href: "/work", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const preferredTheme = storedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(preferredTheme);
    document.documentElement.classList.toggle("dark", preferredTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <header className="sticky top-0 z-30 border-b bg-[var(--surface)]/95 border-[var(--surface-strong)] backdrop-blur-xl text-[var(--foreground)] transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
        <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--foreground)]">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--surface-strong)] bg-[var(--foreground)] text-[var(--background)] shadow-[0_10px_25px_-16px_rgba(15,23,42,0.35)] transition-colors duration-300">
            <span className="text-base">SA</span>
          </span>
          <span>Shabana Asif</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-[var(--foreground)] md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[var(--foreground)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--surface-strong)] bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] transition hover:bg-[var(--background)]/90 hover:text-[var(--foreground)]"
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 3.1a1 1 0 0 1 1 1V6a1 1 0 1 1-2 0V4.1a1 1 0 0 1 1-1Zm0 13.8a5.9 5.9 0 1 0 0-11.8 5.9 5.9 0 0 0 0 11.8Zm8.9-5.9a1 1 0 0 1-1 1h-1.9a1 1 0 1 1 0-2H19.9a1 1 0 0 1 1 1Zm-14 0a1 1 0 0 1-1 1H2a1 1 0 1 1 0-2h1.9a1 1 0 0 1 1 1ZM18 6.7a1 1 0 0 1 1.4 0l1.3 1.3a1 1 0 1 1-1.4 1.4L18 8.1a1 1 0 0 1 0-1.4Zm-12 0a1 1 0 0 1 1.4 0l1.3 1.3a1 1 0 1 1-1.4 1.4L6 8.1a1 1 0 0 1 0-1.4ZM18 17.3a1 1 0 0 1 1.4 0 1 1 0 0 1 0 1.4l-1.3 1.3a1 1 0 1 1-1.4-1.4l1.3-1.3Zm-12 0a1 1 0 0 1 1.4 0l1.3 1.3a1 1 0 1 1-1.4 1.4L6 18.7a1 1 0 0 1 0-1.4Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M21.7 13.35A9 9 0 0 1 10.65 2.3a.75.75 0 0 0-.93.93A7.5 7.5 0 1 0 21.77 13.2a.75.75 0 0 0-.07.15Zm-1.54.89a.75.75 0 0 0 .72-1.04 8.98 8.98 0 0 0-10.7-5.94.75.75 0 0 0-.34 1.3 7.5 7.5 0 1 1 10.32 10.32.75.75 0 0 0 1.04-.72Z" />
              </svg>
            )}
          </button>
          <a
            href="/contact"
            className="inline-flex items-center rounded-full border border-[var(--surface-strong)] bg-[var(--background)] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)] transition hover:bg-[var(--foreground)] hover:text-[var(--background)]"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
}
