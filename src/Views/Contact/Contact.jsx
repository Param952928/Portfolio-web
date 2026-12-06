"use client";
import { useState } from "react";
import Icon from "../../Component/Icons";
import Reveal from "../../Component/ui/Reveal";
import SectionHeading from "../../Component/ui/SectionHeading";
import { profile, socials } from "../../data/data";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <button
      onClick={copy}
      aria-label="Copy email address"
      className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
    >
      <Icon name={copied ? "check" : "copy"} className={`size-4 ${copied ? "text-emerald-500" : ""}`} />
      <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
    </button>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-sm text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-accent focus:bg-surface";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const methods = [
    { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}`, copy: true },
    { icon: "phone", label: "Phone", value: profile.phone, href: profile.phoneHref },
    ...socials
      .filter((s) => s.icon !== "mail")
      .map((s) => ({ icon: s.icon, label: s.label, value: s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: s.href })),
  ];

  return (
    <section className="container-page pt-8">
      <SectionHeading
        as="h1"
        eyebrow="Contact"
        title="Let's work together."
        description="Hiring for a full stack role, or have a product that needs building? Send a message and I'll get back to you within a day or two."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-5">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {methods.map((m, i) => (
            <Reveal key={m.label} delay={i * 70} className="card flex items-center gap-4 p-4 transition-colors hover:border-fg/20">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                <Icon name={m.icon} className="size-[18px]" />
              </span>
              <a
                href={m.href}
                target={m.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="min-w-0 flex-1"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{m.label}</p>
                <p className="truncate text-sm font-medium hover:text-accent">{m.value}</p>
              </a>
              {m.copy ? <CopyEmail /> : <Icon name="arrowUpRight" className="size-4 shrink-0 text-muted" />}
            </Reveal>
          ))}
          <Reveal delay={300} className="card flex items-center gap-3 p-4 text-sm text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to full-time and freelance work · {profile.location}
          </Reveal>
        </div>

        <Reveal delay={120} className="card relative overflow-hidden p-6 sm:p-8 lg:col-span-3">
          <div aria-hidden className="absolute -right-24 -top-24 size-64 rounded-full bg-accent/15 blur-3xl" />
          <form onSubmit={submit} className="relative grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Name</span>
                <input required value={form.name} onChange={update("name")} className={inputCls} placeholder="Jane Doe" autoComplete="name" />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Email</span>
                <input required type="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="jane@company.com" autoComplete="email" />
              </label>
            </div>
            <label className="grid gap-2 text-sm">
              <span className="font-medium">Message</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={update("message")}
                className={`${inputCls} resize-y`}
                placeholder="Tell me about the role or project…"
              />
            </label>
            <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-xs text-muted">This opens your email app with the message filled in.</p>
              <button
                type="submit"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-gradient-accent px-6 text-sm font-medium text-white shadow-[0_10px_30px_-10px_var(--accent)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Send message
                <Icon name="send" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
