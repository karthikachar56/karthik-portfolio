"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Menu, Moon, Send, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, (y / total) * 100)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("karthik-theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#d6e3f8] bg-[#f4f8ff]/90 shadow-sm shadow-blue-950/5 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#070c18]/85"
          : "bg-transparent"
      }`}
    >
      <div
        aria-hidden="true"
        className="h-0.5 bg-gradient-to-r from-[#1e3a8a] via-[#1d4ed8] to-[#0284c7] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-display flex items-center gap-1.5 text-lg font-extrabold tracking-tight text-[#0b1f3a] dark:text-white"
        >
          <span>KARTHIK</span>
          <span className="inline-block h-2 w-2 rounded-full bg-[#1d4ed8] dark:bg-blue-400" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#3b5270] transition-colors hover:bg-[#e7f0fd] hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6e3f8] bg-white text-[#23406e] transition-colors hover:bg-[#eef4ff] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>

          <Link
            href="/resume"
            className="hidden items-center gap-1.5 rounded-lg border border-[#d6e3f8] bg-white px-3.5 py-2 text-sm font-semibold text-[#1e3a5f] transition-colors hover:border-[#93b4f5] hover:bg-[#f6f9ff] hover:text-[#1d4ed8] sm:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </Link>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-lg bg-[#1e3a8a] px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-900/15 transition-all hover:bg-[#1d4ed8] sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6e3f8] bg-white text-[#1e3a5f] lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#d6e3f8] bg-[#f8fbff] px-4 py-4 shadow-lg lg:hidden dark:border-slate-800 dark:bg-[#0b1120]">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1e3a5f] hover:bg-[#e7f0fd] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-[#d6e3f8] pt-3 dark:border-slate-800">
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#d6e3f8] bg-white px-3 py-2 text-sm font-semibold text-[#1e3a5f] dark:border-slate-700 dark:text-slate-200"
              >
                <FileText className="h-4 w-4" />
                Resume
              </Link>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1e3a8a] px-3 py-2 text-sm font-semibold text-white"
              >
                <Send className="h-3.5 w-3.5" />
                Contact
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
