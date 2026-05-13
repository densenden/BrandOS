import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-bg/80 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="gddc-pill">GDDC</span>
          <span className="font-semibold tracking-tight">Academy</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/programme">Programme</Link>
          <Link href="/termine">Termine</Link>
          <Link href="/help/faq">FAQ</Link>
          <Link href="/help">Hilfe</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium px-4 py-2 rounded border border-line hover:bg-surface"
          >
            Anmelden
          </Link>
          <Link
            href="/programme"
            className="text-sm font-semibold px-4 py-2 rounded bg-ink text-bg hover:bg-accent hover:text-ink"
          >
            Kurs finden
          </Link>
        </div>
      </div>
    </header>
  );
}
