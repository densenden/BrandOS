# content/programme

MDX-Inhalte für die Programm-Detail-Seiten (Long-Form-Description, SEO).

Eine Datei pro Programm-`code` (snake_case bzw. lowercase, identisch zum `slug` in `academy_program`):

- `gddc-pilot.mdx`
- `sts-01.mdx`
- `sts-02.mdx`
- `a2-eu.mdx`
- `kritis-spez.mdx`
- `operator.mdx`
- `luc-prep.mdx`
- `thermo-insp.mdx`

BW-Programme (`bw-pilot`, `bw-kritis`, `bw-aufkl`, `bw-wartung`, `luc-bw`) bekommen MDX nur im `bw-portal.gddc-sh.de`-Deployment-Branch — Middleware blendet sie auf der zivilen Domain via `gddc_segment` aus.

Loader: `@next/mdx` ist noch nicht eingebunden. Aktuell zieht `app/programme/[code]/page.tsx` Daten aus `lib/programs.ts` (Static-Seed). MDX-Migration ist in CLAUDE.md §12 Backlog Punkt 2 vermerkt.
