/**
 * Single source of truth for program metadata used across landing,
 * /programme, /programme/[code] and signup pages.
 *
 * Replaces ad-hoc constants in app/page.tsx + app/programme/page.tsx.
 * Once LINK migration 0120 (`academy_program`) is deployed, swap this for a
 * Supabase read in `lib/data.ts`; keep this file as the fallback seed.
 */

export type ProgramCategory =
  | "STS"
  | "A2 Vorbereitung"
  | "Grundlagen"
  | "Spezialisten"
  | "Operator";

export interface Program {
  code: string;
  slug: string;
  name: string;
  category: ProgramCategory;
  ue: number;
  duration: string;
  short: string;
  badge: string;
  /** Long description shown on detail page. */
  long: string;
  /** Curriculum outline. */
  curriculum: { title: string; ue: number; topics: string[] }[];
  /** Prerequisites prose. */
  prerequisites: string[];
  /** Eur price, gross. `null` = on request. */
  priceEur: number | null;
  /** LBA notice required on test-views (A2 only). */
  showLbaNotice?: boolean;
}

export const PROGRAMS: Program[] = [
  {
    code: "STS-01",
    slug: "sts-01",
    name: "STS-01 Theorie + Praxis",
    category: "STS",
    ue: 12,
    duration: "8 UE Theorie + 4 UE Praxis",
    short: "Standard Scenario VLOS über kontrolliertem Bodenbereich. SAIL II.",
    long:
      "STS-01 deckt VLOS-Operationen über kontrolliertem Bodenbereich in besiedeltem Gebiet ab. Du lernst Mission-Planung, Risikobewertung nach SORA-Light und Praxis-Sequenzen auf unserem Center-Trainingsgelände.",
    badge: "Beliebt",
    curriculum: [
      { title: "Regulatorik & SORA-Light", ue: 2, topics: ["EU 2019/947", "LuftVO §21h", "Kontrollierter Bodenbereich"] },
      { title: "Mission-Planung", ue: 2, topics: ["NOTAMs", "Wetter-Briefing", "ConOps-Light"] },
      { title: "Operations Manual", ue: 2, topics: ["Notverfahren", "C2-Link-Loss", "Geofencing"] },
      { title: "Vorbereitung Prüfung", ue: 2, topics: ["Mock-Test", "Frage-Bank STS-01", "Auswertung"] },
      { title: "Praxis-Tag", ue: 4, topics: ["Take-off / Landung", "Mission-Run", "Praxis-Prüfung"] },
    ],
    prerequisites: [
      "A1/A3-Online-Kompetenznachweis (LBA) vorhanden",
      "18 Jahre",
      "Eigene Drohne in C5/C6 oder Leihgerät via GDDC",
    ],
    priceEur: 1450,
  },
  {
    code: "STS-02",
    slug: "sts-02",
    name: "STS-02 Theorie + Praxis",
    category: "STS",
    ue: 10,
    duration: "6 UE Theorie + 4 UE Praxis",
    short: "BVLOS mit Luftraumbeobachtern in dünn besiedelten Gebieten. SAIL III.",
    long:
      "STS-02 ist die Aufbauqualifikation für BVLOS-Operationen mit Airspace Observern in dünn besiedelten Gebieten. Setzt STS-01-Kenntnisse voraus.",
    badge: "Aufbau",
    curriculum: [
      { title: "BVLOS-Regulatorik", ue: 2, topics: ["SAIL III", "Airspace-Observer-Konzept", "C2 Resilienz"] },
      { title: "Risiko-Erweiterung", ue: 2, topics: ["Ground Risk Buffer", "Air Risk", "ARC-Adjacent"] },
      { title: "Operations Manual STS-02", ue: 2, topics: ["BVLOS-NOTAMs", "ATC-Koordination", "Notverfahren"] },
      { title: "Praxis-Tag", ue: 4, topics: ["BVLOS-Sequenz", "Observer-Drill", "Praxis-Prüfung"] },
    ],
    prerequisites: ["STS-01 abgeschlossen", "Ausgewiesene BVLOS-fähige Plattform"],
    priceEur: 1850,
  },
  {
    code: "A2",
    slug: "a2",
    name: "A2 Kompakt",
    category: "A2 Vorbereitung",
    ue: 5,
    duration: "5 UE",
    short: "Vorbereitung auf die A2-Prüfung beim LBA.",
    long:
      "A2 Kompakt bereitet dich gezielt auf die A2-Prüfung beim Luftfahrt-Bundesamt vor. Diese Plattform ersetzt die LBA-Prüfung nicht — sie ist ausschließlich Vorbereitung.",
    badge: "Vorbereitung",
    curriculum: [
      { title: "Luftrecht A2", ue: 2, topics: ["EU 2019/947", "UAS.OPEN.040", "Risikoabstände"] },
      { title: "Meteorologie", ue: 1, topics: ["Windprofile", "Sichtbedingungen"] },
      { title: "Technik", ue: 1, topics: ["Klassen C2", "Geo-Awareness"] },
      { title: "Mock-Test + Auswertung", ue: 1, topics: ["LBA-Frage-Bank", "Lernlücken-Plan"] },
    ],
    prerequisites: ["A1/A3-Online-Kompetenznachweis", "16 Jahre"],
    priceEur: 290,
    showLbaNotice: true,
  },
  {
    code: "KRITIS-Spezialist",
    slug: "kritis-spezialist",
    name: "KRITIS-Spezialist",
    category: "Spezialisten",
    ue: 24,
    duration: "24 UE",
    short: "Drohnen-Inspektion an kritischen Infrastrukturen.",
    long:
      "Spezialisten-Kurs für Inspektion an Energie-, Wasser- und Telekommunikations-Infrastruktur. Verzahnt mit dem GDDC-KRITIS-Wartungsstack.",
    badge: "Spezialisten",
    curriculum: [
      { title: "KRITIS-Regulatorik", ue: 4, topics: ["BSI-Gesetz", "Sektorale Auflagen", "NIS-2"] },
      { title: "Sensorik & Payloads", ue: 6, topics: ["LiDAR", "Thermik", "Methan-Detektion"] },
      { title: "Inspektions-Operationen", ue: 8, topics: ["Hochspannung", "Wasserwerke", "Telco-Türme"] },
      { title: "Audit & Reporting", ue: 6, topics: ["BSI-konformes Reporting", "ISO 17024-Sachverständigen-Modell"] },
    ],
    prerequisites: ["STS-01 abgeschlossen", "Eignung Höhe / Industrie-Umgebung"],
    priceEur: 3950,
  },
  {
    code: "Operator",
    slug: "operator",
    name: "Operator LUC-Vorbereitung",
    category: "Operator",
    ue: 16,
    duration: "16 UE",
    short: "Light UAS Operator Certificate — Betreiber-Pfad.",
    long:
      "Vorbereitung auf die LUC-Beantragung beim LBA für Operatoren mit mehreren Piloten und wiederkehrenden Missionen.",
    badge: "Operator",
    curriculum: [
      { title: "Operations Manual", ue: 4, topics: ["Aufbau", "Versionierung", "Audit-Pfad"] },
      { title: "SMS / Safety Management", ue: 4, topics: ["Risk Register", "Vorfall-Meldewesen"] },
      { title: "Personal & Schulungs-Stack", ue: 4, topics: ["Pilot-Qualifikation", "Recurrent-Training"] },
      { title: "Audit-Vorbereitung", ue: 4, topics: ["LBA-Audit-Simulation", "Dokumenten-Pfad"] },
    ],
    prerequisites: ["STS-01 ODER A2 + 50 Flugstunden", "Betriebliche Struktur (UG / GmbH / Behörde)"],
    priceEur: 2450,
  },
  {
    code: "C0_C4",
    slug: "c0-c4",
    name: "C0–C4 Regulatorik",
    category: "Grundlagen",
    ue: 2,
    duration: "2 UE",
    short: "Geräteklassen, CE-Kennzeichnung und Einsatzbeschränkungen.",
    long:
      "Kompakter Grundlagen-Block für Einsteiger und Behörden-Anwender: welche Klasse darf was, was bedeutet das CE-Klassen-Label, wann brauchst du A2?",
    badge: "Grundlagen",
    curriculum: [
      { title: "Klassen-Überblick", ue: 1, topics: ["C0/C1/C2/C3/C4", "Gewichtsklassen", "Einsatzräume"] },
      { title: "Praxis-Anwendung", ue: 1, topics: ["Beispiel-Geräte", "Was darf ich heute fliegen?"] },
    ],
    prerequisites: [],
    priceEur: 90,
  },
];

export function findProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug.toLowerCase());
}
