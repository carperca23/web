import { experience } from "@/lib/data";
import BorderGlow from "./BorderGlow";
import { cardGlow } from "./cardGlow";
import { Duration } from "./Duration";
import { ExternalLinkIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experiencia" className="border-b border-line py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            title="Experiencia"
            subtitle="Del laboratorio de percepción de un monoplaza autónomo a la ciberseguridad aplicada en banca."
          />
        </Reveal>

        <div className="space-y-6">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.startDate}`}delay={i * 100}>
              <BorderGlow className="group" {...cardGlow}>
                <article className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="text-lg font-medium text-ink">{job.role}</h3>
                      <p className="mt-1 font-mono text-sm text-accent-2">
                        {job.company}
                        {job.link && (
                          <a
                            href={job.link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-2 inline-flex items-center gap-1 text-ink-faint transition-colors hover:text-accent"
                          >
                            {job.link.label}
                            <ExternalLinkIcon className="size-3" />
                          </a>
                        )}
                      </p>
                    </div>
                    <div className="text-right font-mono text-xs text-ink-faint">
                      <p>{job.period}</p>
                      <p className="mt-0.5">
                        {job.location} · <Duration startDate={job.startDate} endDate={job.endDate} />
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-ink-muted">{job.summary}</p>

                  {job.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-ink-faint" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-line-strong px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </BorderGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
