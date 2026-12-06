import Icon from "../../Component/Icons";
import Button from "../../Component/ui/Button";
import Reveal from "../../Component/ui/Reveal";
import SectionHeading from "../../Component/ui/SectionHeading";
import { experience, profile } from "../../data/data";

export default function Resume() {
  return (
    <section className="container-page pt-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          as="h1"
          eyebrow="Resume"
          title="My resume"
          description={`${profile.role} · ${profile.yearsExperience} years of experience · ${experience.length} companies`}
        />
        <Reveal className="flex flex-wrap gap-3">
          <Button href={profile.resume} variant="accent" download="Paramjeet_Singh_Resume.pdf">
            <Icon name="download" className="size-4" />
            Download PDF
          </Button>
          <Button href={profile.resume} variant="ghost" external>
            <Icon name="external" className="size-4" />
            Open in new tab
          </Button>
        </Reveal>
      </div>

      <Reveal delay={100} className="card mt-10 overflow-hidden p-0">
        <div className="flex items-center gap-2 border-b border-line bg-surface-2/60 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-xs text-muted">Paramjeet_Singh_Resume.pdf</span>
        </div>

        {/* Inline PDF viewer on larger screens */}
        <object
          data={`${profile.resume}#view=FitH`}
          type="application/pdf"
          aria-label="Resume PDF"
          className="hidden h-[82vh] min-h-[640px] w-full bg-white md:block"
        >
          <div className="p-10 text-center text-muted">
            Your browser can&apos;t display PDFs inline.{" "}
            <a href={profile.resume} className="text-accent underline">
              Download the resume
            </a>
            .
          </div>
        </object>

        {/* Mobile browsers rarely render inline PDFs, so offer a clear fallback */}
        <div className="flex flex-col items-center gap-4 px-6 py-14 text-center md:hidden">
          <span className="grid size-14 place-items-center rounded-2xl border border-line bg-surface-2 text-accent">
            <Icon name="file" className="size-6" />
          </span>
          <p className="max-w-xs text-sm text-muted">
            Tap below to open or download the full resume as a PDF.
          </p>
          <Button href={profile.resume} variant="primary" external>
            Open resume
            <Icon name="arrowUpRight" className="size-4" />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
