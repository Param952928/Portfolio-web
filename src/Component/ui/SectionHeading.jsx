import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "left", as: Tag = "h2" }) {
  const center = align === "center";
  return (
    <Reveal className={`flex flex-col gap-3 ${center ? "items-center text-center mx-auto" : ""} max-w-2xl`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-6 bg-accent" />
          {eyebrow}
        </span>
      )}
      <Tag className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">{title}</Tag>
      {description && <p className="text-base text-muted text-pretty sm:text-lg">{description}</p>}
    </Reveal>
  );
}
