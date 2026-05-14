import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 text-sm md:grid-cols-4">
        <div>
          <Link href="/" className="mb-4 flex items-center gap-3" aria-label="GDDC Academy">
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
          <p className="leading-relaxed text-mute">
            Drohnen-Ausbildung nach EU 2019/947. PStF-0022 anerkannt.
            <br />
            Betrieben von der GDDC GmbH in Eckernförde.
          </p>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-mute">Lernen</p>
          <ul className="space-y-2 text-mute">
            <li><Link className="hover:text-ink" href="/programme">Programme</Link></li>
            <li><Link className="hover:text-ink" href="/termine">Termine</Link></li>
            <li><Link className="hover:text-ink" href="/help/faq">Häufige Fragen</Link></li>
            <li><Link className="hover:text-ink" href="/help/glossar">Glossar</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-mute">Rechtliches</p>
          <ul className="space-y-2 text-mute">
            <li><Link className="hover:text-ink" href="/help/impressum">Impressum</Link></li>
            <li><Link className="hover:text-ink" href="/help/datenschutz">Datenschutz</Link></li>
            <li><Link className="hover:text-ink" href="/help/agb">AGB</Link></li>
            <li><Link className="hover:text-ink" href="/help/lba-vs-a2">LBA-Abgrenzung</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-mute">Kontakt</p>
          <ul className="space-y-2 text-mute">
            <li><Link className="hover:text-ink" href="/help/kontakt">Kontaktformular</Link></li>
            <li>
              <a className="hover:text-ink" href="mailto:academy@gddc-sh.de">
                academy@gddc-sh.de
              </a>
            </li>
            <li>GDDC GmbH · 24340 Eckernförde</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-mute md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} GDDC GmbH · alle Rechte vorbehalten</div>
          <div className="font-mono text-[11px] uppercase tracking-wider">
            Server DE · ISO-27001-RZ · TLS 1.3
          </div>
        </div>
      </div>
    </footer>
  );
}
