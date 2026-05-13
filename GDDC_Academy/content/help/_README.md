# content/help

MDX-Inhalte für die statischen Help-Seiten unter `app/help/*`.

Die Seiten unter `app/help/<topic>/page.tsx` rendern aktuell deutschen Bestandstext direkt im JSX. Sobald MDX-Loader (z.B. `@next/mdx`) eingebunden ist, wandern die Inhalte hierher:

- `a2-vs-lba.mdx` — LBA-Abgrenzung (Pflicht, Wording exakt wie in CLAUDE.md §9.4)
- `agb.mdx` — Allgemeine Geschäftsbedingungen
- `datenschutz.mdx` — DSGVO-Hinweise
- `faq.mdx` — Häufige Fragen
- `glossar.mdx` — Fachbegriffe (STS-01, A2, BVLOS, …)
- `impressum.mdx` — TMG §5
- `kontakt.mdx` — Kontakt-Anlaufstellen

Quellen für die initialen Inhalte:
- BW-Mockups in `/Users/densen/Dropbox/sen_dev/GDDC_bw-portal/lms/` (nur als Designreferenz, nicht 1:1 portieren)
- Existing JSX in `app/help/<topic>/page.tsx`

Owner: Legal/Marketing review jede Änderung freigeben (Vorgabe PRD 81).
