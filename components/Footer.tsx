import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 text-center font-mono text-xs text-ink-faint sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <p>© {new Date().getFullYear()} {profile.name}.</p>
        <p>Construido con Next.js &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}
