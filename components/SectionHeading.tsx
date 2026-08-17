export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      <div className="flex items-baseline gap-3 font-mono text-sm text-accent">
        <span>{index}</span>
        <span className="h-px flex-1 max-w-10 bg-line-strong" />
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-ink-muted">{subtitle}</p>}
    </div>
  );
}
