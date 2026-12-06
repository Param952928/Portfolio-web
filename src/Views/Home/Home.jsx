import Link from "next/link";
import Icon from "../../Component/Icons";
import Button from "../../Component/ui/Button";
import Reveal from "../../Component/ui/Reveal";
import SectionHeading from "../../Component/ui/SectionHeading";
import ProjectCard from "../../Component/ProjectCard";
import HeroVisual from "../../Component/HeroVisual";
import { experience, profile, projects, services, skillGroups, socials, stats } from "../../data/data";

const heroStack = ["React", "Next.js", "Node.js", "AWS"]
  .map((n) => skillGroups.flatMap((g) => g.items).find((i) => i.name === n))
  .filter(Boolean);

const cubeLogos = ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "Docker"]
  .map((n) => skillGroups.flatMap((g) => g.items).find((i) => i.name === n))
  .filter(Boolean);

function Hero() {
  return (
    <section className="relative -mt-24 overflow-hidden pt-24 sm:-mt-28 sm:pt-28">
      {/* Rich backdrop: grid, drifting gradient blobs, soft vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute hidden dark:block -left-32 top-10 size-[460px] rounded-full bg-[#c7d2fe]/45 blur-[120px] dark:bg-accent/20" />
        <div
          className="animate-blob absolute hidden dark:block right-[-120px] top-0 size-[420px] rounded-full bg-white blur-[110px] dark:bg-accent-3/15"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="animate-blob absolute hidden dark:block bottom-[-160px] left-1/3 size-[480px] rounded-full bg-[#bae6fd]/50 blur-[120px] dark:bg-accent-4/15"
          style={{ animationDelay: "-12s" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-page grid items-center gap-14 pb-20 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pb-28 md:pt-20 lg:gap-16">
        <div className="flex flex-col items-start gap-7">
          {/* Gradient-border badge */}
          <span className="rise rounded-full bg-gradient-to-r from-accent via-accent-3 to-accent-4 p-px shadow-[0_8px_30px_-12px_var(--accent-3)]">
            <span className="flex items-center gap-2 rounded-full bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-fg backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Open to new opportunities
              <span className="text-muted">·</span>
              <span className="text-muted">Full Stack · {profile.yearsExperience} yrs</span>
            </span>
          </span>

          <h1
            className="rise text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.1rem]"
            style={{ "--delay": "80ms" }}
          >
            Crafting{" "}
            <span className="text-gradient-rich font-serif text-[1.12em] font-normal italic tracking-[-0.01em]">scalable SaaS</span>{" "}
            &amp; AI&#8209;powered products for the web.
          </h1>

          <p className="rise max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg" style={{ "--delay": "160ms" }}>
            Hi, I&apos;m <span className="font-semibold text-fg">{profile.name}</span>. I design and ship production apps
            end to end with React, Next.js, Node.js and AWS, from multi-tenant architecture to polished interfaces.
          </p>

          <div className="rise flex flex-wrap items-center gap-3" style={{ "--delay": "240ms" }}>
            <Button href="/project" variant="primary" className="h-12 px-6">
              View my work
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href={profile.resume} variant="ghost" className="h-12 px-6" download="Paramjeet_Singh_Resume.pdf">
              <Icon name="download" className="size-4" />
              Download CV
            </Button>
            <div className="ml-1 flex items-center gap-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  <Icon name={s.icon} className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Companies */}
          <div className="rise w-full border-t border-line pt-6" style={{ "--delay": "320ms" }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Experience at</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
              {experience.map((job) => (
                <li key={job.company} className="text-base font-semibold tracking-tight text-fg/70">
                  {job.company.replace(" Pvt. Ltd.", "")}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroVisual
          stack={heroStack}
          cubeLogos={cubeLogos}
        />
      </div>
    </section>
  );
}

function Marquee() {
  const seen = new Set();
  const logos = skillGroups
    .flatMap((g) => g.items)
    .filter((i) => i.img && !seen.has(i.name) && seen.add(i.name));
  const items = [...logos, ...logos];
  return (
    <section aria-label="Technologies I work with" className="border-y border-line bg-surface/60 py-6 backdrop-blur">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex w-max gap-4">
          {items.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= logos.length}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-fg/80 shadow-[var(--card-shadow)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt="" width={18} height={18} loading="lazy" className={`size-[18px] object-contain ${t.invert ? "dark:invert" : ""}`} />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="container-page py-20">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="bg-surface p-6 sm:p-8">
            <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
              <span className="text-gradient">{s.value}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="container-page py-12">
      <SectionHeading
        eyebrow="What I do"
        title="End-to-end product engineering"
        description="From the first schema to the last pixel: I own features across the stack and ship them to the cloud."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} className="card group p-6 transition-colors hover:border-fg/20">
            <span className="grid size-11 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-transform group-hover:-rotate-6">
              <Icon name={s.icon} />
            </span>
            <h3 className="mt-5 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="container-page py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Selected work"
          title="Featured projects"
          description="A few of the products I've helped design, build and ship."
        />
        <Reveal>
          <Link href="/project" className="group inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent">
            All projects
            <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <Reveal key={p.slug} delay={i * 100}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="container-page py-12">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
        <div aria-hidden className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div aria-hidden className="absolute -bottom-40 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-accent/25 blur-[100px]" />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Have a product in mind? <span className="text-gradient">Let&apos;s build it.</span>
          </h2>
          <p className="text-muted sm:text-lg">
            I&apos;m open to full-time roles and freelance projects. Tell me what you&apos;re working on.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="primary">
              Get in touch
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href={`mailto:${profile.email}`} variant="ghost">
              <Icon name="mail" className="size-4" />
              {profile.email}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <FeaturedProjects />
      <CallToAction />
    </>
  );
}
