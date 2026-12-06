"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../Icons";
import { navLinks, profile } from "../../data/data";

// Icon visibility is driven by the `dark` class on <html>, so no React state is needed.
function ThemeToggle() {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle color theme"
      className="grid size-9 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
    >
      <Icon name="sun" className="hidden size-[18px] dark:block" />
      <Icon name="moon" className="size-[18px] dark:hidden" />
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-[80rem] items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0f172a]/95 px-2 py-2 pl-4 text-white backdrop-blur-xl transition-shadow duration-300 dark:bg-[#1e1b4b]/90 ${
          scrolled || open ? "shadow-[0_18px_40px_-18px_rgb(15_23_42/0.6)]" : "shadow-[0_8px_24px_-16px_rgb(15_23_42/0.45)]"
        }`}
        aria-label="Main"
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${profile.shortName}, home`}>
          <span className="grid size-8 place-items-center rounded-full bg-gradient-accent font-mono text-xs font-bold text-white">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">{profile.shortName}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive(link.path) ? "bg-white/12 text-white" : "text-white/65 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden h-9 items-center rounded-full bg-gradient-accent px-4 text-sm font-medium text-white transition-[filter] hover:brightness-110 sm:inline-flex"
          >
            Let&apos;s talk
          </Link>
          <button
            className="grid size-9 place-items-center rounded-full text-white hover:bg-white/10 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-[80rem] origin-top overflow-hidden rounded-3xl border border-white/10 bg-[#0f172a]/95 backdrop-blur-xl transition-all dark:bg-[#1e1b4b]/95 duration-300 md:hidden ${
          open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-2">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base ${
                  isActive(link.path) ? "bg-white/12 text-white" : "text-white/65"
                }`}
              >
                {link.label}
                <Icon name="arrowRight" className="size-4 opacity-50" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
