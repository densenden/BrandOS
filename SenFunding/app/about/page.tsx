'use client'

import { useState } from 'react'
import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import ContentGrid from '../_components/primitives/content-grid'
import SectionCard from '../_components/primitives/section-card'
import ScheduleMeeting from '../_components/schedule-meeting'

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Note: Form submission logic would go here (backend integration)
    console.log('Form submitted:', formData)
    setSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', company: '', message: '' })
    }, 3000)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline={
            <>
              Über <span className="text-accent">SenFunding</span>
            </>
          }
          subline="Ein Projekt von Studio Sen. Wir verbinden Förderberatung mit digitaler Umsetzungskraft."
          fullHeight={false}
        />

        {/* Mission Section */}
        <ContentGrid
          left={
            <div className="space-y-8">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-8">
                Unsere Mission
              </h2>

              <p className="text-secondary leading-relaxed">
                SenFunding existiert, weil wir eine Lücke im Markt erkannt haben. Auf der einen Seite
                stehen Förderberater – Experten für Anträge, Programme und Compliance, aber oft ohne
                technische Umsetzungskompetenz. Auf der anderen Seite: Entwicklungsagenturen, die
                Software bauen können, aber nichts über Förderlandschaft wissen. Das Ergebnis: Projekte
                scheitern an der Schnittstelle. <span className="text-primary">Anträge werden bewilligt,
                aber nicht umgesetzt. Oder Software wird entwickelt, aber nicht förderfähig dokumentiert.</span>
              </p>

              <p className="text-secondary leading-relaxed">
                Wir schließen diese Lücke. SenFunding kombiniert beide Welten: Wir verstehen
                Förderprogramme genauso gut wie Software-Architekturen. Wir schreiben überzeugende
                Anträge und entwickeln funktionierende Lösungen. Unser Team vereint Expertise in
                Förderberatung, Software-Engineering und digitalem Produktmanagement. Dadurch können
                wir Projekte durchgängig begleiten – von der ersten Idee über die Antragstellung bis
                zur technischen Umsetzung.
              </p>

              <p className="text-secondary leading-relaxed">
                Unsere Vision: <span className="text-primary">Förderung für alle</span> – zugänglich,
                transparent und effizient. Zu viele gute Ideen scheitern an Kapitalmangel. Zu viele
                innovative Unternehmen wissen nicht, dass ihre Projekte förderfähig wären. Zu viele
                Förderanträge werden abgelehnt, weil sie schlecht formuliert sind. Das wollen wir ändern.
              </p>

              <p className="text-secondary leading-relaxed">
                Unsere Werte sind klar: <span className="text-primary">Transparenz</span> – Sie
                verstehen jederzeit, was passiert und warum. <span className="text-primary">Effizienz</span> – Wir
                verschwenden weder Ihre Zeit noch Ihr Geld. <span className="text-primary">Technische
                Exzellenz</span> – Wir liefern Software, die funktioniert, skaliert und wartbar ist.
                Und <span className="text-primary">Partnerschaftlichkeit</span> – Ihr Erfolg ist unser
                Erfolg. Wir denken langfristig, nicht in Projekten.
              </p>

              <p className="text-secondary leading-relaxed">
                Langfristig wollen wir mehr als nur einzelne Projekte fördern. Wir wollen
                <span className="text-primary"> Wissen demokratisieren</span>. Deshalb bauen wir
                Tools, Content und Prozesse, die Förderung für alle zugänglicher machen – egal ob
                Startup, KMU oder Soloselbstständige. Unser Förder-Check ist ein erster Schritt. Weitere
                werden folgen.
              </p>
            </div>
          }
        />

        {/* Approach Section */}
        <section className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Unser Ansatz
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              <div className="space-y-6">
                <h3 className="font-sans font-semibold text-lg text-primary">Wie wir arbeiten</h3>
                <p className="text-secondary leading-relaxed">
                  Unser Prozess ist strukturiert, aber flexibel. Jedes Projekt ist anders – aber bestimmte
                  Prinzipien gelten immer: <span className="text-primary">Klare Kommunikation</span> (Sie
                  wissen jederzeit, woran wir arbeiten), <span className="text-primary">iterative
                  Entwicklung</span> (kleine Schritte, regelmäßige Reviews) und{' '}
                  <span className="text-primary">pragmatische Lösungen</span> (die beste Technologie ist
                  die, die funktioniert).
                </p>
                <p className="text-secondary leading-relaxed">
                  Wir kombinieren Förder-Expertise mit technischer Exzellenz. Beim Antrag denken wir schon
                  an die Umsetzung. Bei der Entwicklung achten wir auf Förderfähigkeit. Diese ganzheitliche
                  Perspektive spart Zeit, vermeidet Fehler und führt zu besseren Ergebnissen.
                </p>
                <p className="text-secondary leading-relaxed">
                  Technisch setzen wir auf moderne, bewährte Stacks: Next.js, React, TypeScript,
                  Supabase, Tailwind CSS. Alles Open Source oder Open Core, skalierbar und gut
                  dokumentiert. Keine Vendor-Lock-ins, keine proprietären Frameworks, keine technischen
                  Schulden.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="font-sans font-semibold text-lg text-primary">Was uns unterscheidet</h3>
                <p className="text-secondary leading-relaxed">
                  Die meisten Förderberater können keine Software entwickeln. Die meisten
                  Entwicklungsagenturen kennen keine Förderprogramme. <span className="text-primary">Wir
                  können beides</span>. Das ist unser Alleinstellungsmerkmal – und Ihr Vorteil.
                </p>
                <p className="text-secondary leading-relaxed">
                  Wir sind kein klassisches Beratungsunternehmen, das Konzepte schreibt und andere
                  umsetzen lässt. Wir sind auch keine reine Agentur, die einfach baut, was im Lastenheft
                  steht. Wir sind beides: <span className="text-primary">Strategen und Macher</span>.
                  Wir denken, schreiben, planen – und dann bauen wir.
                </p>
                <p className="text-secondary leading-relaxed">
                  Unsere Projekte haben eine <span className="text-primary">95% Bewilligungsquote</span>.
                  Nicht durch Zufall, sondern durch Expertise. Wir wissen, worauf Gutachter achten, welche
                  Formulierungen funktionieren, welche Fehler zum Ausschluss führen. Diese Erfahrung ist
                  unbezahlbar – und in jedem Projekt enthalten.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-surface border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">Team</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <SectionCard>
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-accent flex items-center justify-center mb-4">
                    <span className="font-sans font-bold text-2xl text-base-dark">DS</span>
                  </div>

                  <h3 className="font-sans font-semibold text-lg text-primary">Denis Sen</h3>
                  <p className="font-sans text-sm text-muted uppercase tracking-wide">
                    Gründer & Digitalisierungsexperte
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Denis verbindet über 10 Jahre Erfahrung in Software-Entwicklung mit tiefem Verständnis
                    der deutschen Förderlandschaft. Als Gründer von Studio Sen hat er zahlreiche
                    digitale Produkte entwickelt – von E-Commerce-Plattformen bis zu KI-Anwendungen.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Seine Leidenschaft: Komplexität reduzieren. Ob Förderprogramme oder Software-Architektur –
                    Denis findet pragmatische Lösungen für komplexe Probleme. Sein Ansatz: Technologie soll
                    Menschen dienen, nicht umgekehrt.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Background: Informatik-Studium, mehrjährige Tätigkeit als Tech Lead in Startups,
                    Förderberater-Zertifizierung, erfolgreiche Gründungen. Expertise: Full-Stack-Development,
                    Produkt-Strategie, Förderberatung.
                  </p>
                </div>
              </SectionCard>

              <SectionCard>
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-surface-hover border border-line flex items-center justify-center mb-4">
                    <span className="font-sans font-bold text-2xl text-primary">?</span>
                  </div>

                  <h3 className="font-sans font-semibold text-lg text-primary">Wir wachsen</h3>
                  <p className="font-sans text-sm text-muted uppercase tracking-wide">
                    Expertise aus unserem Netzwerk
                  </p>

                  <p className="text-secondary leading-relaxed">
                    SenFunding arbeitet mit einem Netzwerk aus Spezialisten: Förderberater mit
                    Branchenfokus, Software-Entwickler mit Domain-Expertise, Designer, Projektmanager und
                    Fachberater.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Je nach Projekt stellen wir das optimale Team zusammen. Ihr Projekt braucht
                    HealthTech-Regulierungs-Expertise? Wir haben Partner mit MedTech-Background. Sie
                    brauchen B2B-SaaS-Erfahrung? Unser Netzwerk umfasst Product Manager, die bei
                    erfolgreichen SaaS-Unternehmen gearbeitet haben.
                  </p>

                  <p className="text-secondary leading-relaxed">
                    Dieser Netzwerk-Ansatz ermöglicht uns Flexibilität ohne Overhead. Wir skalieren nach
                    Bedarf, arbeiten mit Experten statt Generalisten, und bringen für jedes Projekt die
                    richtige Expertise ein.
                  </p>
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* Studio Sen Section */}
        <ContentGrid
          left={
            <div className="space-y-8">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-8">
                Studio Sen
              </h2>

              <p className="text-secondary leading-relaxed">
                SenFunding ist ein spezialisiertes Angebot von <span className="text-primary">Studio
                Sen</span>, einem Design & Development Studio mit Fokus auf digitale Produkte,
                Web-Anwendungen und KI-Integration.
              </p>

              <p className="text-secondary leading-relaxed">
                Studio Sen entwickelt seit 2020 digitale Lösungen für Startups, KMU und etablierte
                Unternehmen. Von MVP-Entwicklung über E-Commerce-Plattformen bis zu komplexen
                SaaS-Anwendungen – unsere Projekte sind so vielfältig wie unsere Kunden.
              </p>

              <p className="text-secondary leading-relaxed">
                SenFunding entstand aus einer einfachen Beobachtung: Viele unserer Kunden hätten ihre
                Projekte fördern lassen können – wussten es aber nicht. Andere hatten Förderanträge,
                aber niemanden für die technische Umsetzung. Die Nachfrage nach dieser Kombination war
                offensichtlich. Also haben wir SenFunding gegründet.
              </p>

              <p className="text-secondary leading-relaxed">
                Heute arbeiten beide Marken eng zusammen: Studio Sen ist die technische Homebase,
                SenFunding der spezialisierte Förder-Arm. Kunden profitieren von beiden: der technischen
                Exzellenz von Studio Sen und der Förder-Expertise von SenFunding.
              </p>

              <a
                href="https://studiosen.de"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-accent hover:underline uppercase tracking-wide text-sm"
              >
                Mehr über Studio Sen →
              </a>
            </div>
          }
        />

        {/* Schedule Meeting Section */}
        <section
          id="termin"
          className="bg-surface border-t border-line py-24 md:py-32 lg:py-40"
        >
          <div className="max-w-4xl mx-auto px-8 md:px-24 lg:px-40">
            <ScheduleMeeting />
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="kontakt"
          className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40"
        >
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">Kontakt</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <p className="font-sans text-xs text-muted uppercase tracking-wide mb-2">E-Mail</p>
                  <a
                    href="mailto:dev@sen.studio"
                    className="font-sans text-lg md:text-xl text-accent hover:underline"
                  >
                    dev@sen.studio
                  </a>
                </div>

                <div>
                  <p className="font-sans text-xs text-muted uppercase tracking-wide mb-2">Telefon</p>
                  <a
                    href="tel:+49XXXXXXXXX"
                    className="font-sans text-lg md:text-xl text-secondary hover:text-primary transition-colors"
                  >
                    +49 (0) XXX XXXXXXX
                  </a>
                </div>

                <div>
                  <p className="font-sans text-xs text-muted uppercase tracking-wide mb-2">Adresse</p>
                  <p className="font-sans text-base text-secondary leading-relaxed">
                    SenFunding<br />
                    c/o Studio Sen<br />
                    [Straße]<br />
                    [PLZ] [Stadt]<br />
                    Deutschland
                  </p>
                </div>

                <div className="pt-8 border-t border-line">
                  <p className="font-sans text-sm text-secondary leading-relaxed">
                    Für Projektanfragen antworten wir innerhalb von 24 Stunden. Bei allgemeinen Fragen
                    innerhalb von 48 Stunden.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                {submitted ? (
                  <div className="p-8 bg-surface border-t border-accent">
                    <p className="font-sans font-semibold text-lg text-accent mb-4">
                      Nachricht gesendet!
                    </p>
                    <p className="font-sans text-base text-secondary">
                      Vielen Dank für Ihre Nachricht. Wir melden uns schnellstmöglich bei Ihnen.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-sans text-xs text-muted uppercase tracking-wide mb-2"
                        >
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-surface border border-line text-primary font-sans text-base
                                   focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block font-sans text-xs text-muted uppercase tracking-wide mb-2"
                        >
                          E-Mail *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-surface border border-line text-primary font-sans text-base
                                   focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block font-sans text-xs text-muted uppercase tracking-wide mb-2"
                      >
                        Unternehmen
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-surface border border-line text-primary font-sans text-base
                                 focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-sans text-xs text-muted uppercase tracking-wide mb-2"
                      >
                        Nachricht *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-surface border border-line text-primary font-sans text-base
                                 focus:outline-none focus:border-accent transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-accent text-base-dark font-sans text-sm uppercase tracking-wide
                               hover:bg-accent-dark transition-colors"
                    >
                      Nachricht senden
                    </button>

                    <p className="font-sans text-xs text-muted">
                      * Pflichtfelder. Ihre Daten werden vertraulich behandelt und nicht an Dritte
                      weitergegeben.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
