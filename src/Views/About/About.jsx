import Image from "next/image";
import Icon from "../../Component/Icons";
import Button from "../../Component/ui/Button";
import Reveal from "../../Component/ui/Reveal";
import SectionHeading from "../../Component/ui/SectionHeading";
import { CallToAction } from "../Home/Home";
import { education, experience, profile, services } from "../../data/data";

const facts = [
  { label: "Experience", value: `${profile.yearsExperience} years` },
  { label: "Focus", value: "SaaS · AI · eCommerce" },
  { label: "Based in", value: profile.location },
  { label: "Status", value: "Open to work" },
];

export default function About() {
  return (
    <>
      <section className="container-page pt-8">
        <SectionHeading as="h1" eyebrow="About me" title="Engineer, problem solver, product builder." />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="card p-7 sm:p-10 lg:col-span-8">
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {profile.about.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : ""}>
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">
                Work with me
                <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="/resume" variant="ghost">
                <Icon name="file" className="size-4" />
                View resume
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100} className="card relative min-h-[320px] overflow-hidden lg:col-span-4">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover object-top"
            />
          </Reveal>

          <Reveal delay={150} className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-4 lg:col-span-12">
            {facts.map((f) => (
              <div key={f.label} className="bg-surface p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">{f.label}</p>
                <p className="mt-2 font-medium">{f.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="container-page py-24">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Four years across product companies and agencies, growing from associate to senior engineer."
        />
        <ol className="relative mt-14 grid gap-6 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-line md:before:left-[calc(25%+15px)]">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 80} className="relative grid gap-4 pl-12 md:grid-cols-[25%_1fr] md:gap-8 md:pl-0">
              <div className="md:pr-10 md:pt-6 md:text-right">
                <p className="font-mono text-xs text-accent">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>
              <span className="absolute left-0 top-0 grid size-8 place-items-center rounded-full border border-line bg-surface text-accent md:left-[25%] md:top-5">
                <Icon name="briefcase" className="size-4" />
              </span>
              <div className="card p-6 md:ml-12">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-sm text-muted">{job.company}</p>
                <ul className="mt-4 grid gap-2.5 text-sm leading-relaxed text-fg/85">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" className="relative grid gap-4 pl-12 md:grid-cols-[25%_1fr] md:gap-8 md:pl-0">
            <div className="md:pr-10 md:pt-6 md:text-right">
              <p className="font-mono text-xs text-accent">{education.year}</p>
              <p className="mt-1 text-sm text-muted">Education</p>
            </div>
            <span className="absolute left-0 top-0 grid size-8 place-items-center rounded-full border border-line bg-surface text-accent md:left-[25%] md:top-5">
              <Icon name="graduation" className="size-4" />
            </span>
            <div className="card p-6 md:ml-12">
              <h3 className="text-lg font-semibold">{education.degree}</h3>
              <p className="text-sm text-muted">{education.school}</p>
              <p className="mt-3 text-sm text-fg/85">{education.note}</p>
            </div>
          </Reveal>
        </ol>
      </section>

      {/* Services */}
      <section className="container-page pb-12">
        <SectionHeading eyebrow="Capabilities" title="How I can help" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="card flex gap-5 p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                <Icon name={s.icon} />
              </span>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
