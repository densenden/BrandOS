import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import ContentGrid from '../_components/primitives/content-grid'
import SectionCard from '../_components/primitives/section-card'
import Link from 'next/link'

export default function GruenderPage() {
  return (
    <>
      <Navigation />

      <main>
        {/* Hero Section */}
        <HeroSection
          headline={
            <>
              Für <span className="text-accent">Gründer:innen</span> <br />
              & Startups
            </>
          }
          subline="Von der ersten Idee bis zur erfolgreichen Finanzierung. Wir begleiten Gründer:innen durch den gesamten Förderprozess – strategisch, effizient und zukunftssicher."
          fullHeight={false}
        />

        {/* Why Funding for Startups Section */}
        <ContentGrid
          left={
            <div className="space-y-8">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-8">
                Warum Förderung für Startups?
              </h2>

              <p className="text-secondary leading-relaxed">
                Der Weg vom Konzept zum marktreifen Produkt ist teuer. Entwicklung, Team-Aufbau, Marketing – die Kosten summieren sich schnell. Gleichzeitig ist die Phase zwischen Gründung und ersten Umsätzen die kritischste: Die Burn Rate ist hoch, die Cashflow-Situation angespannt, und klassische Finanzierungswege wie Venture Capital bedeuten oft erhebliche Verwässerung.
              </p>

              <p className="text-secondary leading-relaxed">
                Hier kommen öffentliche Förderprogramme ins Spiel. Sie ermöglichen es Startups, ihre Entwicklung voranzutreiben, ohne Anteile abzugeben oder risikoreiche Kredite aufzunehmen. <span className="text-primary">Förderungen sind kein Kredit, sondern nicht rückzahlbare Zuschüsse</span> – vorausgesetzt, Sie erfüllen die Projektanforderungen und dokumentieren korrekt.
              </p>

              <p className="text-secondary leading-relaxed">
                Statistiken zeigen: Über 60% der geförderten Startups erreichen ihre technischen und kommerziellen Meilensteine schneller als ungeförderte Vergleichsunternehmen. Grund dafür ist nicht nur das zusätzliche Kapital, sondern auch die strukturierte Projektplanung, die Förderanträge erfordern. Wer einen Förderantrag schreibt, muss sein Geschäftsmodell durchdenken, Risiken identifizieren und klare Ziele definieren.
              </p>

              <p className="text-secondary leading-relaxed">
                2025 ist ein besonders günstiger Zeitpunkt für Startup-Förderung. Die Bundesregierung hat Programme wie <span className="text-primary">Digital Jetzt</span> aufgestockt, <span className="text-primary">EXIST</span> wurde erweitert, und neue KI- und Deep-Tech-Programme sind hinzugekommen. Gleichzeitig ist die Konkurrenz überschaubar: Viele Gründer:innen wissen gar nicht, welche Förderungen möglich sind – oder scheuen den vermeintlichen Aufwand. Genau hier helfen wir.
              </p>
            </div>
          }
        />

        {/* Services Section */}
        <section className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Unsere Leistungen für Gründer
            </h2>

            <div className="space-y-8">
              <div className="bg-surface border-t border-line p-8 md:p-12 lg:p-16">
                <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-4">
                  01 — Förderstrategie & Beratung
                </h3>
                <p className="text-secondary leading-relaxed mb-4">
                  Nicht jedes Förderprogramm passt zu jeder Gründung. Wir analysieren Ihre Geschäftsidee, Ihr Team, Ihre Finanzplanung und Ihren Markt – und entwickeln eine maßgeschneiderte Förderstrategie. Welches Programm liefert das beste Verhältnis aus Fördersumme, Aufwand und Zeitrahmen? Welche Kombination aus Förderungen macht Sinn?
                </p>
                <p className="text-secondary leading-relaxed">
                  Dabei betrachten wir nicht nur die offensichtlichen Bundesförderungen, sondern auch regionale Programme, EU-Förderungen und branchenspezifische Zuschüsse. Das Ergebnis ist ein konkreter Förderfahrplan mit priorisierten Programmen, Timelines und erwarteten Fördersummen.
                </p>
              </div>

              <div className="bg-surface border-t border-line p-8 md:p-12 lg:p-16">
                <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-4">
                  02 — Antragsunterstützung & Erstellung
                </h3>
                <p className="text-secondary leading-relaxed mb-4">
                  Ein erfolgreicher Förderantrag ist mehr als ein ausgefülltes Formular. Er muss fachlich überzeugen, wirtschaftlich sinnvoll sein und regulatorisch korrekt. Wir übernehmen die komplette Antragserstellung – vom Business Case über die technische Spezifikation bis zur Finanzplanung.
                </p>
                <p className="text-secondary leading-relaxed">
                  Unsere Erfahrung: <span className="text-primary">95% Bewilligungsquote</span> bei eingereichten Anträgen. Das liegt nicht an Glück, sondern an Expertise: Wir wissen, worauf Gutachter achten, welche Formulierungen überzeugen und welche Fehler zum Ausschluss führen. Jeder Antrag wird intern geprüft, bevor er eingereicht wird.
                </p>
              </div>

              <div className="bg-surface border-t border-line p-8 md:p-12 lg:p-16">
                <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-4">
                  03 — Technische Umsetzung
                </h3>
                <p className="text-secondary leading-relaxed mb-4">
                  Das ist unser Alleinstellungsmerkmal: Wir entwickeln nicht nur Anträge, sondern auch die digitalen Lösungen, die Sie benötigen. MVP-Entwicklung, Web-Plattformen, mobile Apps, KI-Integration – unser Tech-Team setzt um, was gefördert wird.
                </p>
                <p className="text-secondary leading-relaxed">
                  Der Vorteil: Kein Kommunikationsbruch zwischen Förderberatung und Entwicklung. Die Projektspezifikation aus dem Antrag wird direkt zur Entwicklungs-Roadmap. Budgetplanung, Meilensteindefinition, technische Dokumentation – alles ist aufeinander abgestimmt. Das spart Zeit, vermeidet Missverständnisse und stellt sicher, dass das Endprodukt tatsächlich förderfähig ist.
                </p>
              </div>

              <div className="bg-surface border-t border-line p-8 md:p-12 lg:p-16">
                <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-4">
                  04 — Projektbegleitung & Reporting
                </h3>
                <p className="text-secondary leading-relaxed mb-4">
                  Nach der Bewilligung beginnt die eigentliche Arbeit: Projektdurchführung, Meilenstein-Tracking, Verwendungsnachweise, Zwischenberichte. Fördergeber verlangen detaillierte Dokumentation – und wer hier schlampig arbeitet, riskiert Rückforderungen.
                </p>
                <p className="text-secondary leading-relaxed">
                  Wir begleiten Sie durchgängig: Von der Kick-off-Phase bis zum Abschlussbericht. Projektmanagement, Zeit- und Kostentracking, Dokumentation, Kommunikation mit Förderstellen – Sie konzentrieren sich auf Ihr Produkt, wir kümmern uns um die Compliance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Funding Programs Section */}
        <section className="bg-surface border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Förderprogramme im Überblick
            </h2>

            <div className="space-y-0">
              <SectionCard title="EXIST-Gründerstipendium">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Das EXIST-Gründerstipendium ist das wichtigste Förderprogramm für technologieorientierte und wissensbasierte Gründungen aus Hochschulen. Es richtet sich an Studierende, Absolvent:innen und wissenschaftliche Mitarbeiter:innen, die eine innovative Geschäftsidee haben und diese zu einem Unternehmen entwickeln wollen.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Die Förderung umfasst ein <span className="text-primary">persönliches Stipendium von bis zu 3.000€ pro Monat</span> für bis zu zwölf Monate, sowie Sachkosten von bis zu 30.000€ und Coaching-Budget. Für Teams sind Gesamtförderungen von über 150.000€ möglich. Das Stipendium ist nicht rückzahlbar – Sie müssen keine Anteile abgeben und erhalten gleichzeitig professionelle Gründungsberatung.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Voraussetzungen: Die Gründung muss innovativ und wissensbasiert sein. Das Team sollte relevante Fachexpertise mitbringen. Eine Hochschule muss als Partner fungieren und Infrastruktur bereitstellen. Der Antrag wird von Gutachtern bewertet – hier zählt die Überzeugungskraft Ihres Konzepts.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Fördersumme: bis 150.000€
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Laufzeit: 12 Monate
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Typ: Zuschuss
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="INVEST – Zuschuss für Wagniskapital">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    INVEST fördert junge Unternehmen indirekt: Es erstattet privaten Investor:innen 25% ihrer Investition als Zuschuss – und senkt damit das Risiko für Angel Investments erheblich. Für Startups bedeutet das: Einfacherer Zugang zu privatem Kapital, bessere Konditionen und mehr Verhandlungsmacht gegenüber Investoren.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Das Programm ist zweistufig: Der <span className="text-primary">Erwerbszuschuss</span> erstattet 25% der Investitionssumme (max. 250.000€ Investition, also 62.500€ Zuschuss). Der <span className="text-primary">Exit-Zuschuss</span> erstattet bei erfolgreichem Exit weitere 25% des realisierten Veräußerungsgewinns. Damit wird Gründungsfinanzierung für beide Seiten attraktiver.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Wichtig: Das Startup muss bestimmte Kriterien erfüllen (Alter, Innovationsgrad, Unabhängigkeit). Der Investor muss eine natürliche Person sein – keine institutionellen Anleger. Der Prozess ist bürokratisch, aber lohnenswert: Wir kennen die Fallstricke und wickeln INVEST-Anträge routinemäßig ab.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Erwerbszuschuss: 25% (max. 62.500€)
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Investor-Förderung
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Kombinierbar
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="ERP-Gründerkredit">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Der ERP-Gründerkredit der KfW ist ein zinsgünstiger Kredit für Gründungen und junge Unternehmen (bis 5 Jahre). Anders als klassische Bankkredite bietet er <span className="text-primary">lange Laufzeiten, niedrige Zinsen und tilgungsfreie Anlaufjahre</span> – ideal für kapitalintensive Gründungen, die Zeit zum Wachsen brauchen.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Gefördert werden Investitionen (Hardware, Software, Einrichtung) und Betriebsmittel (Personal, Marketing, laufende Kosten). Die Kreditsumme liegt bei bis zu 25 Millionen Euro, wobei die KfW 100% des Risikos übernimmt – Ihre Hausbank ist nur durchleitende Stelle. Die ersten zwei Jahre sind tilgungsfrei, die Zinsen liegen deutlich unter Marktniveau.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Der ERP-Kredit ist besonders interessant in Kombination mit Zuschüssen: EXIST oder Digital Jetzt decken die Entwicklung, der ERP-Kredit finanziert Wachstum und Skalierung. Wir begleiten sowohl die Antragstellung bei der KfW als auch die Verhandlungen mit Ihrer Hausbank.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Kreditsumme: bis 25 Mio. €
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Zinsgünstig
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      2 Jahre tilgungsfrei
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Digital Jetzt">
                <div className="space-y-4">
                  <p className="text-secondary leading-relaxed">
                    Digital Jetzt richtet sich zwar primär an KMU, ist aber auch für junge Unternehmen relevant – insbesondere für Startups, die <span className="text-primary">bereits erste Mitarbeiter:innen beschäftigen</span> und ihre Digitalisierung vorantreiben wollen. Das Programm fördert Software-Investitionen, Digitalisierungsberatung und Qualifikation.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Gefördert werden bis zu 50% der Projektkosten (max. 100.000€ für größere Unternehmen, abgestuft nach Mitarbeiterzahl). Typische Projekte: E-Commerce-Plattformen, CRM-Systeme, ERP-Software, Cloud-Migration, KI-Integration. Die Mindestinvestition liegt bei 17.000€ – das Programm ist also für substanzielle Digitalisierungsprojekte gedacht.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Wichtig: Der Antrag muss vor Projektbeginn gestellt werden. Die Bewilligung dauert 4-8 Wochen. Anschließend haben Sie 12 Monate Zeit für die Umsetzung. Wir übernehmen Antragstellung, Projektplanung und Entwicklung – und stellen sicher, dass alle Anforderungen erfüllt werden.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <span className="px-4 py-2 bg-base-dark text-accent border border-accent">
                      Förderquote: bis 50%
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Max. 100.000€
                    </span>
                    <span className="px-4 py-2 bg-base-dark text-secondary border border-line">
                      Digitalisierung
                    </span>
                  </div>
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* Success Stories Section */}
        <ContentGrid
          left={
            <div className="space-y-12">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                Erfolgsgeschichten
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="font-sans font-semibold text-lg text-primary mb-3">
                    HealthTech Startup — KI-gestützte Diagnostik
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      <span className="text-primary font-medium">Challenge:</span> Ein Team aus drei Biomedizin-Absolventen hatte einen vielversprechenden KI-Algorithmus für Früherkennung entwickelt, aber keine Finanzierung für MVP und klinische Validierung. Klassisches VC-Funding kam nicht in Frage – zu frühe Phase, zu reguliertes Umfeld.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Solution:</span> Wir entwickelten eine zweigleisige Förderstrategie: EXIST-Gründerstipendium für die Gründungsphase (12 Monate, Team-Stipendien + Sachkosten) plus regionaler Innovationsgutschein für externes Fach-Consulting. Der EXIST-Antrag wurde binnen 6 Wochen bewilligt.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Funding:</span> 120.000€ (EXIST) + 15.000€ (Innovationsgutschein) = 135.000€ Gesamtförderung
                    </p>
                    <p>
                      <span className="text-primary font-medium">Results:</span> Nach 10 Monaten: funktionierender MVP, erste Pilotkunden aus zwei Kliniken, erfolgreiche Anschlussfinanzierung (Series A, 2 Mio. €). Das Team behielt 100% Ownership während der Entwicklungsphase.
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-8">
                  <h3 className="font-sans font-semibold text-lg text-primary mb-3">
                    SaaS Platform — B2B Automatisierung
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      <span className="text-primary font-medium">Challenge:</span> Zwei Software-Entwickler wollten eine B2B-SaaS-Plattform für Workflow-Automatisierung bauen. Die technische Expertise war da, aber weder Kapital noch Förder-Know-how. Zeitfenster: 12 Monate bis zum Market Fit.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Solution:</span> Kombination aus INVEST-Zuschuss (über Angel-Investor) und ERP-Gründerkredit. Der Investor brachte 200.000€ ein, erhielt dafür 25% Zuschuss über INVEST (50.000€). Zusätzlich: 150.000€ ERP-Kredit für Skalierung. Gesamtkapital: 350.000€.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Funding:</span> 200.000€ (Investor) + 50.000€ (INVEST-Zuschuss) + 150.000€ (ERP-Kredit)
                    </p>
                    <p>
                      <span className="text-primary font-medium">Results:</span> MVP nach 5 Monaten, erste zahlende Kunden nach 8 Monaten, Break-even nach 14 Monaten. Der reduzierte Equity-Dilution durch INVEST machte spätere Finanzierungsrunden deutlich attraktiver.
                    </p>
                  </div>
                </div>

                <div className="border-t border-line pt-8">
                  <h3 className="font-sans font-semibold text-lg text-primary mb-3">
                    E-Commerce Innovation — Nachhaltige Mode
                  </h3>
                  <div className="space-y-3 text-secondary leading-relaxed">
                    <p>
                      <span className="text-primary font-medium">Challenge:</span> Eine Fashion-Designerin wollte einen nachhaltigen Online-Marktplatz für lokale Produzenten aufbauen. Technische Skills: null. Budget: begrenzt. Vision: klar.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Solution:</span> Digital Jetzt Förderung für Plattform-Entwicklung. Wir übernahmen Antragstellung und komplette technische Umsetzung: Next.js-Frontend, Headless CMS, Payment-Integration, Vendor-Portal. Projektlaufzeit: 8 Monate.
                    </p>
                    <p>
                      <span className="text-primary font-medium">Funding:</span> 50.000€ (Digital Jetzt, 50% Förderquote bei 100k Gesamtinvestition)
                    </p>
                    <p>
                      <span className="text-primary font-medium">Results:</span> Launch mit 25 Vendor-Partnern, über 500 Produkte, funktionierendes Fulfillment. Conversion Rate: 3,2% (überdurchschnittlich für Fashion-E-Commerce). Die Gründerin konnte sich auf Marke, Marketing und Partnerships konzentrieren – Technik lief.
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
              Der Weg zur Förderung
            </h2>

            <div className="space-y-0">
              <div className="border-t border-line pt-8 pb-8">
                <div className="flex gap-8 items-start">
                  <div className="font-sans font-bold text-accent text-2xl md:text-4xl flex-shrink-0">
                    01
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-3">
                      Erstgespräch & Analyse
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      In einem kostenlosen Erstgespräch (45-60 Minuten) analysieren wir Ihre Gründungsidee, Ihr Team, Ihren Markt und Ihre Finanzplanung. Wir identifizieren passende Förderprogramme und geben eine erste Einschätzung zu Erfolgschancen, Fördersumme und Zeitbedarf. Ergebnis: Klarheit über nächste Schritte.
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
                      Förderstrategie entwickeln
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Wir erstellen einen detaillierten Förderfahrplan: Welche Programme in welcher Reihenfolge? Welche Kombinationen sind möglich? Welcher Zeitrahmen ist realistisch? Inklusive Budget-Planung, Meilenstein-Definition und Risiko-Assessment. Dauer: 1-2 Wochen.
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
                      Antragsvorbereitung
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Jetzt wird es konkret: Wir entwickeln Business Case, technische Spezifikation, Finanzplan, Arbeitsplan und alle weiteren Antragsbestandteile. Sie liefern Fach-Input, wir schreiben. Iterativer Prozess mit mehreren Review-Runden. Dauer: 2-4 Wochen, je nach Programmkomplexität.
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
                      Einreichung & Follow-up
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Wir reichen den Antrag fristgerecht ein, kommunizieren mit der Förderstelle und beantworten Rückfragen. Bei manchen Programmen gibt es Pitch-Termine oder Gutachter-Gespräche – wir bereiten Sie darauf vor. Bearbeitungsdauer der Förderstellen: 4-12 Wochen.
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
                      Bewilligung & Projektstart
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Nach der Bewilligung geht es los: Kick-off-Meeting, detaillierte Projektplanung, Setup von Tracking-Systemen, Vertragsunterzeichnung mit Förderstelle. Wir sorgen dafür, dass alle administrativen Anforderungen erfüllt sind, bevor die Entwicklung startet.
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
                      Projektdurchführung & Monitoring
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Während der Projektlaufzeit: regelmäßige Status-Meetings, Meilenstein-Tracking, Budget-Controlling, Dokumentation. Bei technischen Projekten übernehmen wir die Entwicklung direkt. Bei anderen: Projektmanagement und Qualitätssicherung. Laufzeit: 6-24 Monate, je nach Programm.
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
                      Abschluss & Verwendungsnachweis
                    </h3>
                    <p className="text-secondary leading-relaxed">
                      Am Projektende steht der Verwendungsnachweis: detaillierte Aufstellung aller Kosten, Nachweise über Zielerreichung, Abschlussbericht. Wir erstellen diese Dokumente, reichen sie ein und kommunizieren mit der Förderstelle bis zur finalen Abnahme. Erst dann ist das Projekt wirklich abgeschlossen.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 md:p-12 bg-surface border-t border-line">
              <p className="font-sans text-lg text-secondary leading-relaxed mb-4">
                <span className="text-primary font-medium">Typische Gesamtdauer:</span> Von Erstkontakt bis Projektabschluss vergehen typischerweise 9-18 Monate, abhängig von Programm und Projektumfang.
              </p>
              <p className="font-sans text-base text-muted">
                Die gute Nachricht: Der größte Teil dieser Zeit ist produktive Arbeit an Ihrem Projekt – nicht Warten auf Behörden.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-surface border-t border-line py-32 md:py-40 lg:py-48">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="font-sans font-semibold text-xl md:text-display text-primary mb-8">
              Bereit für den nächsten Schritt?
            </h2>

            <p className="font-sans text-base md:text-lg text-secondary mb-12 leading-relaxed">
              Starten Sie mit unserem kostenlosen Förder-Check. In 3 Minuten erfahren Sie, welche Förderprogramme zu Ihrer Gründung passen.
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
