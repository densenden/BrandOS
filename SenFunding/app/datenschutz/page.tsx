import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import ContentGrid from '../_components/primitives/content-grid'

export default function DatenschutzPage() {
  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline="Datenschutzerklärung"
          subline="Informationen zur Verarbeitung Ihrer Daten gemäß DSGVO"
          fullHeight={false}
        />

        <ContentGrid
          left={
            <div className="space-y-12">
              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">1. Datenschutz auf einen Blick</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                    personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                    Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">
                  2. Verantwortlicher für die Datenverarbeitung
                </h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-2">
                  <p>SenFunding</p>
                  <p>c/o Studio Sen</p>
                  <p>[Straße und Hausnummer]</p>
                  <p>[PLZ] [Stadt]</p>
                  <p>Deutschland</p>
                  <p className="mt-4">
                    E-Mail:{' '}
                    <a href="mailto:dev@sen.studio" className="text-accent hover:underline">
                      dev@sen.studio
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">
                  3. Datenerfassung auf dieser Website
                </h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    <span className="text-primary font-medium">
                      Wie erfassen wir Ihre Daten?
                    </span>{' '}
                    Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei
                    kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere
                    Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch
                    unsere IT-Systeme erfasst.
                  </p>
                  <p>
                    <span className="text-primary font-medium">Wofür nutzen wir Ihre Daten?</span> Ein
                    Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
                    gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet
                    werden.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">4. Hosting</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die
                    personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den
                    Servern des Hosters gespeichert. Hierbei kann es sich v.a. um IP-Adressen,
                    Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen,
                    Webseitenzugriffe und sonstige Daten, die über eine Website generiert werden,
                    handeln.
                  </p>
                  <p>
                    Der Einsatz des Hosters erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren
                    potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse
                    einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots
                    durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">5. Server-Log-Dateien</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Der Provider der Seiten erhebt und speichert automatisch Informationen in so
                    genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies
                    sind:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>Browsertyp und Browserversion</li>
                    <li>Verwendetes Betriebssystem</li>
                    <li>Referrer URL</li>
                    <li>Hostname des zugreifenden Rechners</li>
                    <li>Uhrzeit der Serveranfrage</li>
                    <li>IP-Adresse</li>
                  </ul>
                  <p className="mt-4">
                    Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
                    Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">6. Kontaktformular</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus
                    dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                    Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
                    Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                  </p>
                  <p>
                    Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO,
                    sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur
                    Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen
                    beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven
                    Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">7. Ihre Rechte</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>Sie haben jederzeit das Recht:</p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>
                      gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen
                      Daten zu verlangen
                    </li>
                    <li>
                      gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder
                      Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen
                    </li>
                    <li>
                      gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen
                      Daten zu verlangen
                    </li>
                    <li>
                      gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen
                      Daten zu verlangen
                    </li>
                    <li>gemäß Art. 20 DSGVO Ihre personenbezogenen Daten in einem strukturierten,
                      gängigen und maschinenlesbaren Format zu erhalten</li>
                    <li>
                      gemäß Art. 21 DSGVO Widerspruch gegen die Verarbeitung Ihrer personenbezogenen
                      Daten einzulegen
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">8. Beschwerderecht</h2>
                <div className="font-sans text-base text-secondary leading-relaxed">
                  <p>
                    Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die
                    Verarbeitung Ihrer personenbezogenen Daten durch uns zu beschweren.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-line">
                <p className="font-sans text-sm text-muted">
                  Stand dieser Datenschutzerklärung: November 2024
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
