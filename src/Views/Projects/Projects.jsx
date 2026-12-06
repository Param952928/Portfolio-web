"use client";
import { useMemo, useState } from "react";
import ProjectCard from "../../Component/ProjectCard";
import SectionHeading from "../../Component/ui/SectionHeading";
import { projects } from "../../data/data";

export default function Projects() {
  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], []);
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="container-page pt-8">
      <SectionHeading
        as="h1"
        eyebrow="Projects"
        title="Products I've built and shipped."
        description="SaaS platforms, voice AI, eCommerce and EdTech: production work for clients and employers across the full stack."
      />

      <div role="group" aria-label="Filter projects by category" className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const on = c === active;
          return (
            <button
              key={c}
              onClick={() => setActive(c)}
              aria-pressed={on}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                on ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-fg/30 hover:text-fg"
              }`}
            >
              {c}
              <span className={`font-mono text-[11px] ${on ? "opacity-70" : "opacity-60"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <div key={p.slug} className="rise">
            <ProjectCard project={p} index={projects.indexOf(p)} />
          </div>
        ))}
      </div>
    </section>
  );
}
