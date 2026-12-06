import Icon from "../../Component/Icons";
import Reveal from "../../Component/ui/Reveal";
import SectionHeading from "../../Component/ui/SectionHeading";
import { CallToAction } from "../Home/Home";
import { skillGroups } from "../../data/data";

function SkillChip({ item }) {
  return (
    <li className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface-2/60 px-3 py-2 text-sm transition-colors hover:border-fg/20 hover:bg-surface-2">
      {item.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.img}
          alt=""
          width={18}
          height={18}
          loading="lazy"
          className={`size-[18px] object-contain ${item.invert ? "dark:invert" : ""}`}
        />
      ) : (
        <span className="size-1.5 rounded-full bg-accent" />
      )}
      <span className="text-fg/90">{item.name}</span>
    </li>
  );
}

export default function Skill() {
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <section className="container-page pt-8">
        <SectionHeading
          as="h1"
          eyebrow="Skills & tools"
          title="The stack I use to ship."
          description={`${total}+ technologies across the frontend, backend, data, cloud and AI, used every day on production products.`}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              delay={(i % 3) * 80}
              className={`card flex flex-col p-6 ${i === 0 ? "md:col-span-2" : ""} ${
                i === skillGroups.length - 1 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                    <Icon name={group.icon} className="size-[18px]" />
                  </span>
                  <h2 className="font-semibold">{group.title}</h2>
                </div>
                <span className="font-mono text-xs text-muted">{String(group.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillChip key={item.name} item={item} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="h-16" />
      <CallToAction />
    </>
  );
}
