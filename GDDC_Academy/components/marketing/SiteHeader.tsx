import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="GDDC Academy — Start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/GDDC-Logo-2026_light-pill.svg"
            alt="GDDC"
            className="gddc-pill-svg"
            width={48}
            height={22}
          />
          <span className="text-base font-medium tracking-tight">Academy</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          <Link href="/programme" className="hover:text-accentHover">Programme</Link>
          <Link href="/termine"   className="hover:text-accentHover">Termine</Link>
          <Link href="/help/faq"  className="hover:text-accentHover">FAQ</Link>
          <Link href="/help"      className="hover:text-accentHover">Hilfe</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded px-4 py-2 text-sm font-medium text-mute hover:bg-surface hover:text-ink"
          >
            Anmelden
          </Link>
          <Link
            href="/programme"
            className="rounded bg-ink px-4 py-2 text-sm font-semibold text-bg transition hover:bg-accent hover:text-ink"
          >
            Kurs finden
          </Link>
        </div>
      </div>
    </header>
  );
}
