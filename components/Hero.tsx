import { profile } from "@/lib/data";
import { DitherBackground } from "./DitherBackground";
import { MapPinIcon, ArrowIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 opacity-75">
        <DitherBackground
          waveColor={[0.349, 0.663, 1]}
          disableAnimation={false}
          enableMouseInteraction
          mouseRadius={0.5}
          colorNum={4}
          pixelSize={3}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.1}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_90%_at_50%_20%,transparent_45%,var(--color-canvas)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/75 to-transparent sm:via-canvas/60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-canvas" />

      <div className="relative pointer-events-none mx-auto max-w-6xl px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
        <h1 className="text-glow max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>

        <p className="text-contrast mt-5 max-w-2xl text-lg font-mono text-accent-2 sm:text-xl">
          {profile.headline}
        </p>

        <p className="text-contrast mt-6 max-w-2xl text-balance text-base leading-relaxed text-ink-muted sm:text-lg">
          {profile.summary}
        </p>

        <div className="text-contrast mt-6 flex items-center gap-1.5 font-mono text-sm text-ink-faint">
          <MapPinIcon className="size-4" />
          {profile.location}
        </div>

        <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 font-mono text-sm font-medium text-canvas transition-colors hover:bg-accent-2"
          >
            Ver proyectos
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded border border-line-strong px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Contactar
          </a>
        </div>
      </div>
    </section>
  );
}
