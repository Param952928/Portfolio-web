import Link from "next/link";
import Icon from "../Icons";
import { navLinks, profile, socials } from "../../data/data";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-gradient-accent font-mono text-xs font-bold text-white">
              {profile.initials}
            </span>
            <span className="font-semibold tracking-tight">{profile.name}</span>
          </Link>
          <p className="mt-4 text-sm text-muted">
            {profile.role} building scalable SaaS, AI and eCommerce products.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/30 hover:text-fg"
              >
                <Icon name={s.icon} className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 text-sm sm:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Pages</p>
            <ul className="mt-4 grid gap-2.5">
              {navLinks.map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className="text-fg/80 hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Contact</p>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <a href={`mailto:${profile.email}`} className="break-all text-fg/80 hover:text-fg">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="text-fg/80 hover:text-fg">
                  {profile.phone}
                </a>
              </li>
              <li className="text-muted">{profile.location}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
