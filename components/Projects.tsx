import { projects } from "@/lib/data";
import BorderGlow from "./BorderGlow";
import { cardGlow } from "./cardGlow";
import { ExternalLinkIcon, GitHubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="proyectos" className="border-b border-line py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            title="Proyectos destacados"
            subtitle="Simulación física, criptografía e IA aplicada — código público, con el porqué de cada decisión técnica."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 80}>
              <BorderGlow className="group h-full" {...cardGlow}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        {project.category}
                      </p>
                      <h3 className="mt-1.5 text-base font-medium text-ink">{project.title}</h3>
                    </div>
                    <span className="mt-1 flex shrink-0 items-center gap-1.5 text-ink-faint transition-colors group-hover:text-accent">
                      <GitHubIcon className="size-4" />
                      <ExternalLinkIcon className="size-3.5" />
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-line-strong px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </a>
              </BorderGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
