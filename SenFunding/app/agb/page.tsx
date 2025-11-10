import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import ContentGrid from '../_components/primitives/content-grid'

export default function AGBPage() {
  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline="Allgemeine Geschäftsbedingungen"
          subline="Gültig für alle Dienstleistungen von SenFunding"
          fullHeight={false}
        />

        <ContentGrid
          left={
            <div className="space-y-12">
              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">1. Geltungsbereich</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen
                    SenFunding (nachfolgend "Auftragnehmer") und dem Kunden (nachfolgend
                    "Auftraggeber") über Beratungs-, Entwicklungs- und Umsetzungsleistungen im Bereich
                    Förderberatung und Digitalisierung.
                  </p>
                  <p>
                    Abweichende, entgegenstehende oder ergänzende Allgemeine Geschäftsbedingungen des
                    Auftraggebers werden nur dann und insoweit Vertragsbestandteil, als der
                    Auftragnehmer ihrer Geltung ausdrücklich schriftlich zugestimmt hat.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">2. Vertragsgegenstand</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Der Auftragnehmer erbringt für den Auftraggeber Dienstleistungen im Bereich:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>Förderberatung und -strategie</li>
                    <li>Antragstellung und Dokumentation für Förderprogramme</li>
                    <li>Software-Entwicklung und technische Umsetzung</li>
                    <li>Projektbegleitung und -management</li>
                    <li>Beratung zu Digitalisierungsvorhaben</li>
                  </ul>
                  <p className="mt-4">
                    Der konkrete Leistungsumfang ergibt sich aus dem jeweiligen Einzelvertrag bzw.
                    Angebot.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">3. Vertragsschluss</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Angebote des Auftragnehmers sind freibleibend und unverbindlich, sofern nicht
                    ausdrücklich als verbindlich gekennzeichnet. Der Vertrag kommt durch schriftliche
                    Auftragsbestätigung des Auftragnehmers oder durch Beginn der Leistungserbringung
                    zustande.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">4. Vergütung und Zahlung</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Die Vergütung richtet sich nach dem jeweiligen Angebot bzw. der
                    Auftragsbestätigung. Sofern nicht anders vereinbart, erfolgt die Abrechnung nach
                    Aufwand auf Stundenbasis.
                  </p>
                  <p>
                    Rechnungen sind innerhalb von 14 Tagen nach Rechnungsdatum ohne Abzug zur Zahlung
                    fällig. Bei Zahlungsverzug werden Verzugszinsen in Höhe von 9 Prozentpunkten über
                    dem jeweiligen Basiszinssatz berechnet.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">5. Mitwirkungspflichten</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Der Auftraggeber verpflichtet sich, alle für die Leistungserbringung erforderlichen
                    Informationen, Unterlagen und Zugänge rechtzeitig und vollständig zur Verfügung zu
                    stellen. Verzögerungen, die durch unzureichende Mitwirkung des Auftraggebers
                    entstehen, gehen nicht zu Lasten des Auftragnehmers.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">6. Urheberrechte</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Alle im Rahmen des Auftrags erstellten Werke (Software, Dokumentationen, Konzepte
                    etc.) bleiben bis zur vollständigen Bezahlung Eigentum des Auftragnehmers. Nach
                    vollständiger Zahlung gehen die Nutzungsrechte im vereinbarten Umfang auf den
                    Auftraggeber über.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">7. Vertraulichkeit</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Beide Parteien verpflichten sich, alle im Rahmen der Zusammenarbeit bekannt
                    gewordenen vertraulichen Informationen streng vertraulich zu behandeln und nicht an
                    Dritte weiterzugeben.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">8. Haftung</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Der Auftragnehmer haftet unbeschränkt für Schäden aus der Verletzung des Lebens, des
                    Körpers oder der Gesundheit sowie für Schäden, die auf einer vorsätzlichen oder grob
                    fahrlässigen Pflichtverletzung beruhen.
                  </p>
                  <p>
                    Im Übrigen ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden
                    begrenzt. Die Haftung für leichte Fahrlässigkeit ist ausgeschlossen.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">9. Kündigung</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Beide Parteien können den Vertrag aus wichtigem Grund außerordentlich kündigen. Das
                    Recht zur ordentlichen Kündigung richtet sich nach den Vereinbarungen im
                    Einzelvertrag.
                  </p>
                  <p>
                    Bei Kündigung durch den Auftraggeber sind bereits erbrachte Leistungen anteilig zu
                    vergüten.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">10. Schlussbestimmungen</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des
                    UN-Kaufrechts.
                  </p>
                  <p>
                    Gerichtsstand für alle Streitigkeiten aus diesem Vertrag ist, soweit gesetzlich
                    zulässig, der Sitz des Auftragnehmers.
                  </p>
                  <p>
                    Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, bleibt die
                    Wirksamkeit der übrigen Bestimmungen hiervon unberührt.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-line">
                <p className="font-sans text-sm text-muted">
                  Stand dieser AGB: November 2024
                </p>
              </div>
            </div>
          }
        />
      </main>

      <Footer />
    </>
  )
}
