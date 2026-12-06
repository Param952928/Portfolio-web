import Icon from "./Icons";
import Tag from "./ui/Tag";

export default function ProjectCard({ project, index = 0 }) {
  const [from, to] = project.accent;
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
      {/* Cover */}
      <div className="relative h-44 overflow-hidden border-b border-line bg-surface-2">
        <div
          className="absolute inset-0 opacity-90 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: `radial-gradient(80% 90% at 85% 10%, rgb(255 255 255 / 0.35), transparent 60%), linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
          }}
        />
        <div className="bg-dots absolute inset-0 opacity-40 mix-blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-between p-5">
          <span className="text-3xl font-semibold tracking-tight text-white drop-shadow-sm">{project.title}</span>
          <span className="font-mono text-xs text-white/80">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <span className="absolute left-5 top-5 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{project.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.desc}</p>
        </div>

        <ul className="grid gap-1.5 text-sm">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-fg/85">
              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line pt-4 text-sm">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-fg hover:text-accent"
            >
              Visit live site
              <Icon name="arrowUpRight" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ) : (
            <span className="text-muted">Private / client project</span>
          )}
          <span className="text-xs text-muted">{project.url ? new URL(project.url).hostname : ""}</span>
        </div>
      </div>
    </article>
  );
}
