import { profile } from "@/lib/data";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contacto" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            title="Contacto"
            subtitle="¿Hablamos de ciberseguridad, agentes de IA o sistemas embebidos? Escríbeme."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="relative overflow-hidden rounded-lg border border-line bg-panel p-8 sm:p-12">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 text-xl font-medium text-ink transition-colors hover:text-accent sm:text-2xl"
                >
                  <MailIcon className="size-6 text-accent" />
                  {profile.email}
                  <ArrowIcon className="size-4 -rotate-45 text-ink-faint transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                </a>
                <p className="mt-3 flex items-center gap-1.5 font-mono text-sm text-ink-faint">
                  <MapPinIcon className="size-4" />
                  {profile.location}
                </p>
              </div>

              <div className="flex gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-line-strong px-4 py-2.5 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedInIcon className="size-4" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-line-strong px-4 py-2.5 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
