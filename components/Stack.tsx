import { stack } from "@/lib/data";
import BorderGlow from "./BorderGlow";
import { cardGlow } from "./cardGlow";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Stack() {
  return (
    <section id="stack" className="border-b border-line py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="04" title="Stack técnico" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group, i) => (
            <Reveal key={group.category} delay={i * 70}>
              <BorderGlow className="h-full" {...cardGlow}>
                <div className="p-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-line-strong bg-panel-2 px-2.5 py-1 text-sm text-ink-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </BorderGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
