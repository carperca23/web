import { certifications, education, profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="sobre-mi" className="border-b border-line py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="01" title="Sobre mí" />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2" delay={80}>
            <div className="space-y-6">
              <p className="leading-relaxed text-ink-muted">{profile.summary}</p>

              <div>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Idiomas
                </h3>
                <ul className="space-y-1.5">
                  {profile.languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between border-b border-line/60 py-1.5 text-sm"
                    >
                      <span className="text-ink">{lang.name}</span>
                      <span className="font-mono text-ink-faint">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Certificaciones
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <li
                      key={cert}
                      className="rounded border border-line-strong bg-panel px-2.5 py-1 text-xs text-ink-muted"
                    >
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={160}>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-ink-faint">
              Formación
            </h3>
            <ol className="relative space-y-8 border-l border-line pl-6">
              {education.map((item) => (
                <li key={item.degree} className="relative">
                  <span className="absolute -left-[27px] top-1 size-2.5 rounded-full border-2 border-canvas bg-accent" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-medium text-ink">{item.degree}</h4>
                    <span className="font-mono text-xs text-accent-2">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{item.institution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-faint">{item.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
