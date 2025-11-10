import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import ContentGrid from '../_components/primitives/content-grid'
import SectionCard from '../_components/primitives/section-card'
import Link from 'next/link'

export default function KMUPage() {
  return (
    <>
      <Navigation />

      <main>
        {/* Hero Section */}
        <HeroSection
          headline={
            <>
              Digitale <br />
              Transformation <span className="text-accent">fördern</span> lassen
            </>
          }
          subline="Für etablierte Unternehmen und KMU. Nutzen Sie Förderprogramme, um Ihre Digitalisierungsstrategie wirtschaftlich umzusetzen."
          fullHeight={false}
        />

        {/* Why Strategic Funding Section */}
        <ContentGrid
          left={
            <div className="space-y-8">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-8">
                Digitalisierung strategisch finanzieren
              </h2>

              <p className="text-secondary leading-relaxed">
                Digitalisierung ist längst kein Zukunftsthema mehr, sondern Wettbewerbsfaktor. E-Commerce, CRM-Systeme, Automatisierung, Cloud-Migration, KI-Integration – wer heute nicht digital arbeitet, verliert Marktanteile. Doch viele KMU zögern. Nicht aus Unwissen, sondern aus finanzieller Vorsicht. <span className="text-primary">Digitalisierungsprojekte sind teuer, risikoreich und oft schwer kalkulierbar.</span>
              </p>

              <p className="text-secondary leading-relaxed">
                Hier kommen Förderprogramme ins Spiel. Der Bund, die Länder und die EU stellen jährlich Milliarden für die Digitalisierung von KMU bereit – doch nur ein Bruchteil wird abgerufen. Grund: fehlende Transparenz, komplexe Antragsprozesse und Unsicherheit über förderfähige Maßnahmen. Viele Unternehmen wissen schlicht nicht, dass ihre geplanten Investitionen förderfähig wären.
              </p>

              <p className="text-secondary leading-relaxed">
                Die Vorteile von Förderfinanzierung liegen auf der Hand: <span className="text-primary">Reduktion des Investitionsrisikos um 30-50%</span>, Verbesserung des ROI durch günstigere Kapitalkosten, und strukturierte Projektplanung durch Förderanforderungen. Ein gut geplantes, gefördertes Digitalisierungsprojekt zahlt sich typischerweise innerhalb von 18-24 Monaten aus – ungefördert dauert es oft doppelt so lange.
              </p>

              <p className="text-secondary leading-relaxed">
                2025 sind die Rahmenbedingungen besonders günstig. Programme wie <span className="text-primary">Digital Jetzt</span> wurden verlängert und aufgestockt, regionale Innovationsförderungen sind großzügig dotiert, und neue KI-spezifische Programme sind hinzugekommen. Gleichzeitig steigt der Digitalisierungsdruck: Kunden erwarten Online-Services, Lieferketten werden digital, und KI-Tools verändern ganze Branchen. Wer jetzt investiert – und clever finanziert – sichert sich langfristige Wettbewerbsvorteile.
              </p>
            </div>
          }
        />

        {/* Funding Programs Section */}
        <section className="bg-surface border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Förderprogramme für KMU
            </h2>

            <div className="space-y-0">
              <SectionCard title="go-digital">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Das go-digital Programm ist ideal für kleinere und mittlere Unternehmen, die <span className="text-primary">erste Schritte in Richtung Digitalisierung</span> machen wollen. Es fördert Beratungs- und Umsetzungsleistungen in drei Modulen: digitale Markterschließung, digitalisierte Geschäftsprozesse und IT-Sicherheit.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Die Förderquote liegt bei 50% für Unternehmen mit Sitz in nicht-strukturschwachen Regionen, und bis zu 70% in strukturschwachen Gebieten. Die maximale Fördersumme beträgt 16.500€ pro Modul. Typische Anwendungsfälle: Aufbau eines Online-Shops, Einführung digitaler Dokumentenverwaltung, Implementierung von Cybersecurity-Maßnahmen.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Wichtig: go-digital fördert ausschließlich über autorisierte Beratungsunternehmen. Wir sind autorisierter Partner und wickeln den gesamten Prozess ab – von der Antragsstellung über die Beratung bis zur technischen Umsetzung. Das Programm ist unkompliziert, schnell (Bewilligung innerhalb 4 Wochen) und ideal für erste Digitalisierungsschritte.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Förderung: bis 16.500€
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Förderquote: 50-70%
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      3 Module
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Digital Jetzt">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Digital Jetzt ist das Flaggschiff-Programm für umfassende Digitalisierungsvorhaben. Es richtet sich an KMU mit mindestens 3 Mitarbeitern und fördert sowohl <span className="text-primary">Investitionen in digitale Technologien</span> als auch Qualifizierung von Mitarbeitenden. Die Förderung ist deutlich großzügiger als go-digital und ermöglicht substanzielle Projekte.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Die Fördersumme richtet sich nach Unternehmensgröße: Bis zu 50.000€ für Kleinstunternehmen (3-9 Mitarbeiter), bis zu 100.000€ für größere KMU. Die Förderquote liegt bei 30-50%, abhängig von Mitarbeiterzahl und Projekttyp. Die Mindestinvestition beträgt 17.000€ – das Programm ist also für substanzielle Digitalisierungsprojekte gedacht.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Gefördert werden: Software-Lizenzen, Cloud-Services, Hardware, IT-Sicherheit, digitale Prozesse, E-Commerce-Plattformen, CRM/ERP-Systeme, KI-Implementierung und mehr. Auch externe Beratung und Schulung sind förderfähig. Wir übernehmen Antragstellung, Projektplanung und – bei technischen Projekten – die komplette Entwicklung. Projektlaufzeit: 12 Monate.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Förderung: bis 100.000€
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Förderquote: 30-50%
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      12 Monate Laufzeit
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Investitionsförderung (Regional)">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Neben Bundesprogrammen bieten alle 16 Bundesländer eigene Investitionsförderungen an. Diese Programme variieren stark in Umfang, Konditionen und Schwerpunkt – gemeinsam ist ihnen: Sie fördern <span className="text-primary">substanzielle Investitionen in Digitalisierung, Innovation und Wachstum</span>.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Beispiele: Die hessische DigiBonus fördert IT-Investitionen mit bis zu 12.000€ (80% Förderquote). Bayern bietet über das Digitalbonus-Programm bis zu 50.000€ für Digitalisierungsprojekte. Nordrhein-Westfalen fördert über das Mittelstand Innovativ Programm digitale Transformationsprojekte mit bis zu 200.000€. Die Konditionen sind oft attraktiver als Bundesprogramme – aber weniger bekannt.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Wir kennen die Förderlandschaft in allen Bundesländern und identifizieren die Programme mit dem besten Kosten-Nutzen-Verhältnis für Ihr Projekt. Oft ist eine Kombination aus Landes- und Bundesmitteln optimal – etwa go-digital für Konzeption plus regionale Förderung für Umsetzung.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Förderung: stark variabel
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      16 Bundesländer
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Kombinierbar
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Innovationsgutscheine">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Innovationsgutscheine sind niedrigschwellige Förderprogramme für <span className="text-primary">kleinere Innovations- und Digitalisierungsprojekte</span>. Die Fördersummen liegen typischerweise zwischen 5.000€ und 15.000€, die Antragstellung ist unkompliziert, und die Bewilligung erfolgt schnell.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Typische Anwendungsfälle: Machbarkeitsstudien für neue Technologien, Prototypen-Entwicklung, Beratung zu KI-Integration, Marktanalysen für digitale Geschäftsmodelle, Proof-of-Concept-Projekte. Innovationsgutscheine eignen sich perfekt, um neue Ideen zu testen, ohne große Investitionsrisiken einzugehen.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Fast jedes Bundesland bietet eigene Innovationsgutschein-Programme an – mit unterschiedlichen Namen und Konditionen, aber ähnlichem Konzept. Wir helfen Ihnen, das passende Programm zu finden und den Antrag zu stellen. Von Idee bis Bewilligung: oft nur 4-6 Wochen.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Förderung: 5.000€ - 15.000€
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Niedrigschwellig
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Schnelle Bewilligung
                    </span>
                  </div>
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <ContentGrid
          left={
            <div className="space-y-12">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                Typische Anwendungsfälle
              </h2>

              <div className="space-y-10">
                <div>
                  <h3 className="font-sans font-semibold text-lg text-primary mb-4">
                    E-Commerce-Plattformen
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      Der Aufbau oder die Modernisierung eines Online-Shops ist einer der häufigsten Anwendungsfälle für Förderung. Ob B2C-Shop für Endkunden oder B2B-Plattform für Geschäftskunden – die Investition ist substanziell, der Business Case klar, und die Förderfähigkeit eindeutig.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Typische Projektkosten:</span> 40.000€ - 120.000€, abhängig von Komplexität, Integration bestehender Systeme und Anforderungen an Design/UX. Enthalten: Frontend-Entwicklung, Backend-Infrastruktur, Payment-Integration, CMS-Anbindung, Produktdatenmanagement, Bestellabwicklung.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Förderpotential:</span> Bei Digital Jetzt bis zu 50.000€ (50% Förderquote bei 100k Investment). Kombiniert mit go-digital Modul "Digitale Markterschließung": zusätzliche 16.500€ für Konzeption und Marketing-Setup.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Technologie-Stack:</span> Wir setzen auf moderne, wartbare Lösungen: Next.js (Frontend), Headless Commerce (Medusa.js oder Shopify), Stripe (Payments), Cloud-Hosting (Vercel/AWS). Alle Komponenten sind förderfähig, skalierbar und zukunftssicher.
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-8">
                  <h3 className="font-sans font-semibold text-lg text-primary mb-4">
                    CRM & ERP-Systeme
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      Digitale Prozesse beginnen mit digitalen Daten. CRM-Systeme (Customer Relationship Management) und ERP-Systeme (Enterprise Resource Planning) sind das Rückgrat moderner Unternehmensführung. Sie zentralisieren Kundendaten, automatisieren Workflows und schaffen Transparenz über alle Geschäftsprozesse.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Typische Projektkosten:</span> 30.000€ - 80.000€ für Lizenzierung, Customizing, Migration bestehender Daten, Schulung und Integration. Standard-Lösungen (Salesforce, HubSpot, SAP) sind günstiger, aber oft weniger flexibel. Maßgeschneiderte Systeme sind teurer, aber perfekt auf Ihre Prozesse zugeschnitten.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Förderpotential:</span> Digital Jetzt fördert sowohl Lizenzen als auch Implementierung. Bei 60k Gesamtinvestition: 30k Förderung möglich (50%). Zusätzlich: Mitarbeiter-Qualifizierung ist förderfähig – ideal für Change Management.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Unser Ansatz:</span> Wir analysieren Ihre bestehenden Prozesse, identifizieren Optimierungspotenziale und entwickeln entweder eine maßgeschneiderte Lösung oder konfigurieren ein bestehendes System optimal. Ziel: Effizienzgewinn, nicht nur Digitalisierung.
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-8">
                  <h3 className="font-sans font-semibold text-lg text-primary mb-4">
                    Automatisierung & KI-Integration
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      Künstliche Intelligenz ist nicht mehr Zukunftsmusik, sondern Werkzeug. Von automatisierter Kundenkommunikation über intelligente Datenanalyse bis zu vorausschauender Wartung – KI-Anwendungen schaffen messbare Effizienzgewinne. Und sie sind förderfähig.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Typische Projektkosten:</span> 25.000€ - 100.000€, abhängig von Komplexität und Datenvolumen. Beispiele: KI-gestützter Chatbot für Kundenservice (25k), automatisierte Dokumentenverarbeitung mit OCR und NLP (40k), Predictive Analytics für Lageroptimierung (80k).
                    </p>
                    <p>
                      <span className="text-primary font-medium">Förderpotential:</span> KI-Projekte werden bevorzugt behandelt. Digital Jetzt fördert bis zu 50%, regionale Programme oft noch mehr. Einige Bundesländer haben spezielle KI-Förderprogramme mit Zuschüssen bis 200.000€.
                    </p>
                    <p>
                      <span className="text-primary font-medium">ROI-Beispiel:</span> Ein mittelständischer Maschinenbauer implementierte KI-gestützte Predictive Maintenance. Investition: 70k (35k gefördert). Ergebnis: 40% weniger Ausfallzeiten, 25% niedrigere Wartungskosten. ROI nach 16 Monaten.
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-8">
                  <h3 className="font-sans font-semibold text-lg text-primary mb-4">
                    Cloud-Migration & IT-Modernisierung
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      Legacy-Systeme sind teuer, unsicher und unflexibel. Cloud-Migration reduziert IT-Kosten, verbessert Skalierbarkeit und ermöglicht Remote-Work. Doch die Migration ist komplex: Datenübertragung, Prozessanpassung, Mitarbeiter-Schulung, Sicherheitskonzepte.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Typische Projektkosten:</span> 20.000€ - 60.000€ für KMU mit 10-50 Mitarbeitern. Enthalten: Ist-Analyse, Migrations-Konzept, Datenübertragung, System-Setup, Testing, Schulung. Laufende Cloud-Kosten sind separat, aber oft günstiger als bisherige IT-Infrastruktur.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Förderpotential:</span> go-digital Modul "Digitalisierte Geschäftsprozesse" fördert Cloud-Migration mit bis zu 16.500€. Digital Jetzt fördert umfassendere Projekte mit bis zu 40.000€. IT-Sicherheitsmaßnahmen (Backups, Verschlüsselung) sind ebenfalls förderfähig.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Langfristige Einsparungen:</span> Unternehmen sparen durchschnittlich 30-40% ihrer IT-Kosten durch Cloud-Migration. Keine Server-Hardware mehr, keine Wartungsverträge, skalierbare Ressourcen nach Bedarf.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        {/* Process Section */}
        <section className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Unser Prozess
            </h2>

            <div className="space-y-0">
              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    01
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Bedarfsanalyse & Strategieentwicklung
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Im ersten Schritt analysieren wir Ihre aktuelle IT-Landschaft, Geschäftsprozesse und Digitalisierungsziele. Wo liegen die größten Effizienzpotenziale? Welche Systeme sind veraltet? Welche Prozesse können automatisiert werden? Ergebnis: Eine priorisierte Roadmap mit konkreten Maßnahmen, Zeitplänen und Investitionsvolumen.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    02
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Fördermittelrecherche
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Basierend auf Ihrer Roadmap identifizieren wir passende Förderprogramme. Wir prüfen Bund, Land und EU – und berücksichtigen branchenspezifische Programme. Das Ergebnis ist ein konkreter Finanzierungsplan: Welches Programm für welches Projekt? Welche Förderquote ist realistisch? Welche Eigenmittel sind erforderlich? Zeitaufwand: 1-2 Wochen.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    03
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Antragserstellung
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Wir erstellen den kompletten Förderantrag: Projektbeschreibung, technische Spezifikation, Kosten- und Finanzierungsplan, Arbeitsplan, Wirtschaftlichkeitsrechnung. Bei technischen Projekten liefern wir auch Architektur-Diagramme und Technologie-Entscheidungen. Jeder Antrag wird intern reviewt, bevor er eingereicht wird. Zeitaufwand: 2-4 Wochen.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    04
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Projektplanung
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Nach Bewilligung beginnt die Detailplanung: Projektstrukturplan, Meilensteine, Ressourcenallokation, Risikomanagement. Bei Software-Projekten: User Stories, Sprint-Planung, Architektur-Design. Bei Beratungsprojekten: Workshop-Formate, Deliverables, Review-Zyklen. Ziel: Ein klarer Fahrplan vom Projekt-Kick-off bis zur Abnahme.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    05
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Technische Umsetzung
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Jetzt wird entwickelt. Unser Tech-Team setzt die Lösung um – agil, iterativ und mit regelmäßigen Reviews. Sie erhalten alle 2 Wochen ein Update: Was wurde erreicht? Was kommt als Nächstes? Welche Entscheidungen müssen getroffen werden? Transparenz ist wichtig – schließlich ist es Ihr Projekt, auch wenn wir die Technik liefern.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    06
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Qualitätssicherung & Testing
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Bevor eine Lösung live geht, wird sie getestet. Funktionalität, Performance, Sicherheit, Usability – jede Komponente wird geprüft. Bei komplexen Systemen: User Acceptance Testing mit Ihren Mitarbeitern. Bei B2C-Anwendungen: Beta-Tests mit echten Nutzern. Bugs werden gefixed, Feedback wird eingearbeitet, bis alles rund läuft.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    07
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Abnahme & Dokumentation
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Am Projektende steht die formale Abnahme. Wir dokumentieren alles: technische Architektur, Code-Dokumentation, User-Handbücher, Admin-Guides. Diese Dokumentation ist nicht nur für Sie wichtig, sondern auch für den Verwendungsnachweis gegenüber der Förderstelle. Alles muss lückenlos nachvollziehbar sein.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    08
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Nachbetreuung & Support
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Nach Go-Live sind wir nicht verschwunden. Wir bieten Wartung, Support und Weiterentwicklung – entweder als Festpreis-Paket oder auf Stundenbasis. Software lebt, Anforderungen ändern sich, neue Features werden gewünscht. Wir bleiben Ihr Partner – auch nach Projektabschluss.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ROI Section */}
        <ContentGrid
          left={
            <div className="space-y-8">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-8">
                ROI & Wirtschaftlichkeit
              </h2>

              <p className="text-secondary leading-relaxed">
                Digitalisierung ist kein Selbstzweck, sondern Investition – und Investitionen müssen sich rechnen. Durch Förderung verbessert sich die Wirtschaftlichkeit dramatisch. Ein Rechenbeispiel:
              </p>

              <div className="bg-base-dark border-t border-accent p-8 md:p-12">
                <h3 className="font-sans font-semibold text-lg text-primary mb-6">
                  Beispielrechnung: E-Commerce-Plattform
                </h3>

                <div className="space-y-4 text-secondary">
                  <div className="flex justify-between items-center pb-3 border-b border-line">
                    <span>Gesamtinvestition (Development, Design, Integration)</span>
                    <span className="text-primary font-medium">80.000€</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-line">
                    <span>Förderung Digital Jetzt (50%)</span>
                    <span className="text-accent font-medium">- 40.000€</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-line">
                    <span className="text-primary font-medium">Netto-Investition (Eigenmittel)</span>
                    <span className="text-primary font-sans font-semibold text-xl">40.000€</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-sm text-muted">Laufende Kosten (Hosting, Wartung)</span>
                    <span className="text-sm text-muted">~500€/Monat</span>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-line">
                  <h4 className="font-sans font-semibold text-base text-primary mb-4">
                    Erwartete Erträge (Jahr 1)
                  </h4>
                  <div className="space-y-3 text-secondary text-sm">
                    <p>
                      <span className="text-primary">Umsatzsteigerung:</span> 150.000€ zusätzlicher Online-Umsatz (konservative Schätzung)
                    </p>
                    <p>
                      <span className="text-primary">Marge:</span> 35% Bruttomarge = 52.500€ Bruttogewinn
                    </p>
                    <p>
                      <span className="text-primary">Kosteneinsparungen:</span> Reduktion manueller Bestellabwicklung = 8.000€/Jahr
                    </p>
                    <p className="pt-4 text-primary font-medium">
                      Gesamtertrag Jahr 1: ~60.000€
                    </p>
                  </div>
                </div>

                <div className="mt-6 p-6 bg-surface">
                  <p className="text-accent font-sans font-semibold text-lg">
                    ROI: Nach 10 Monaten break-even
                  </p>
                  <p className="text-secondary text-sm mt-2">
                    Ohne Förderung wäre der Break-even erst nach 20 Monaten erreicht – die Förderung halbiert die Amortisationszeit.
                  </p>
                </div>
              </div>

              <p className="text-secondary leading-relaxed">
                Langfristige Vorteile gehen weit über reinen ROI hinaus: <span className="text-primary">Wettbewerbsvorteile durch moderne Infrastruktur</span>, bessere Kundenerfahrung, Skalierbarkeit für Wachstum, Datengrundlage für strategische Entscheidungen, und Attraktivität als Arbeitgeber (moderne Tools ziehen gute Talente an).
              </p>

              <p className="text-secondary leading-relaxed">
                Unsere Erfahrung: Geförderte Digitalisierungsprojekte zahlen sich durchschnittlich <span className="text-primary">binnen 12-18 Monaten aus</span>. Danach generieren sie kontinuierlich Mehrwert – durch höhere Umsätze, niedrigere Kosten oder beides.
              </p>
            </div>
          }
        />

        {/* Final CTA Section */}
        <section className="bg-surface border-t border-line py-32 md:py-40 lg:py-48">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="font-sans font-semibold text-xl md:text-display text-primary mb-8">
              Bereit für den nächsten Schritt?
            </h2>

            <p className="font-sans text-base md:text-lg text-secondary mb-12 leading-relaxed">
              Starten Sie mit unserem kostenlosen Förder-Check. In 3 Minuten erfahren Sie, welche Förderprogramme zu Ihrem Unternehmen passen.
            </p>

            <Link
              href="/check"
              className="cta-button inline-block px-12 py-5 bg-accent text-base-dark text-base font-medium uppercase tracking-wide hover:bg-accent-dark transition-colors"
            >
              Jetzt Förder-Check starten
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
