import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4 text-sm">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="gddc-pill">GDDC</span>
            <span className="font-semibold">Academy</span>
          </div>
          <p className="text-mute leading-relaxed">
            Drohnen-Ausbildung nach EU 2019/947. PStF-0022 anerkannt.
            <br />
            Betrieben von der GDDC GmbH in Eckernförde.
          </p>
        </div>

        <div>
          <div className="font-medium mb-3">Lernen</div>
          <ul className="space-y-2 text-mute">
            <li><Link href="/programme">Programme</Link></li>
            <li><Link href="/termine">Termine</Link></li>
            <li><Link href="/help/faq">Häufige Fragen</Link></li>
            <li><Link href="/help/glossar">Glossar</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-medium mb-3">Rechtliches</div>
          <ul className="space-y-2 text-mute">
            <li><Link href="/help/impressum">Impressum</Link></li>
            <li><Link href="/help/datenschutz">Datenschutz</Link></li>
            <li><Link href="/help/agb">AGB</Link></li>
            <li><Link href="/help/lba-vs-a2">LBA-Abgrenzung</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-medium mb-3">Kontakt</div>
          <ul className="space-y-2 text-mute">
            <li><Link href="/help/kontakt">Kontaktformular</Link></li>
            <li><a href="mailto:academy-support@gddc-sh.de">academy-support@gddc-sh.de</a></li>
            <li>GDDC GmbH · 24340 Eckernförde</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 py-4 text-xs text-mute flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>© {new Date().getFullYear()} GDDC GmbH · alle Rechte vorbehalten</div>
          <div className="text-[11px]">Server-Standort Deutschland · ISO 27001-Rechenzentrum · TLS 1.3</div>
        </div>
      </div>
    </footer>
  );
}
