import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import ContentGrid from '../_components/primitives/content-grid'

export default function ImpressumPage() {
  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline="Impressum"
          subline="Angaben gemäß § 5 TMG"
          fullHeight={false}
        />

        <ContentGrid
          left={
            <div className="space-y-12">
              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">Anbieter</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-2">
                  <p>SenFunding</p>
                  <p>c/o Studio Sen</p>
                  <p>[Straße und Hausnummer]</p>
                  <p>[PLZ] [Stadt]</p>
                  <p>Deutschland</p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">Kontakt</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-2">
                  <p>
                    E-Mail:{' '}
                    <a href="mailto:dev@sen.studio" className="text-accent hover:underline">
                      dev@sen.studio
                    </a>
                  </p>
                  <p>Telefon: +49 (0) XXX XXXXXXX</p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">
                  Verantwortlich für den Inhalt
                </h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-2">
                  <p>Denis Sen</p>
                  <p>[Adresse]</p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">
                  Umsatzsteuer-Identifikationsnummer
                </h2>
                <div className="font-sans text-base text-secondary leading-relaxed">
                  <p>Umsatzsteuer-ID gemäß §27 a Umsatzsteuergesetz: [USt-IdNr.]</p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">
                  Berufshaftpflichtversicherung
                </h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-2">
                  <p>[Name der Versicherung]</p>
                  <p>[Adresse der Versicherung]</p>
                  <p>Geltungsbereich: Deutschland</p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">
                  Streitschlichtung
                </h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS)
                    bereit:{' '}
                    <a
                      href="https://ec.europa.eu/consumers/odr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      https://ec.europa.eu/consumers/odr
                    </a>
                  </p>
                  <p>
                    Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                    Verbraucherschlichtungsstelle teilzunehmen.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans font-semibold text-lg text-primary mb-4">Haftungshinweis</h2>
                <div className="font-sans text-base text-secondary leading-relaxed space-y-4">
                  <p>
                    <span className="text-primary font-medium">Haftung für Inhalte:</span> Die Inhalte
                    unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
                    Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
                    Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
                    nach den allgemeinen Gesetzen verantwortlich.
                  </p>
                  <p>
                    <span className="text-primary font-medium">Haftung für Links:</span> Unser Angebot
                    enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss
                    haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für
                    die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
                    Seiten verantwortlich.
                  </p>
                  <p>
                    <span className="text-primary font-medium">Urheberrecht:</span> Die durch die
                    Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
                    deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
                    der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
                    Zustimmung des jeweiligen Autors bzw. Erstellers.
                  </p>
                </div>
              </div>
            </div>
          }
        />
      </main>

      <Footer />
    </>
  )
}
