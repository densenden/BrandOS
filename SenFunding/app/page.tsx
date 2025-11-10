import Navigation from './_components/navigation'
import Footer from './_components/footer'
import HeroSection from './_components/primitives/hero-section'
import ContentGrid from './_components/primitives/content-grid'
import SectionCard from './_components/primitives/section-card'
import QuoteSection from './_components/primitives/quote-section'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navigation />

      <main>
        {/* Hero Section - Massive headline */}
        <HeroSection
          headline={
            <>
              Förderung <br />
              trifft <span className="text-accent">Innovation</span>
            </>
          }
          subline="Wir verbinden Förderberatung mit digitaler Umsetzungskraft. Von der ersten Idee bis zur förderfähigen Lösung – klar, effizient und zukunftssicher."
          cta={
            <Link
              href="/check"
              className="cta-button inline-block px-12 py-5 bg-accent text-base-dark text-base font-medium uppercase tracking-wide hover:bg-accent-dark transition-colors"
            >
              Jetzt Förder-Check starten
            </Link>
          }
        />

        {/* About Grid Section - 2 columns with extensive content */}
        <ContentGrid
          left={
            <div className="space-y-8">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-8">
                Was wir machen
              </h2>

              <p className="text-secondary leading-relaxed">
                Digitale Transformation kostet Geld. Förderung gibt es genug. Aber der Weg von der Geschäftsidee zum bewilligten Antrag ist komplex, zeitaufwendig und oft frustrierend. Genau hier setzen wir an.
              </p>

              <p className="text-secondary leading-relaxed">
                SenFunding verbindet zwei Welten: <span className="text-primary">Förderberatung</span> und <span className="text-primary">technische Umsetzung</span>. Wir analysieren nicht nur, welche Förderprogramme zu Ihrem Projekt passen – wir entwickeln auch die digitalen Lösungen, die Sie benötigen. Vom initialen Förder-Check über den Antrag bis zur Projektumsetzung begleiten wir Sie durchgängig.
              </p>

              <p className="text-secondary leading-relaxed">
                Unser Team vereint Expertise in Förderberatung, Software-Entwicklung und digitalem Produktmanagement. Dadurch verstehen wir sowohl die regulatorischen Anforderungen der Fördergeber als auch die praktischen Herausforderungen der Umsetzung. Das Ergebnis: Anträge, die nicht nur genehmigt werden, sondern auch zu echten, funktionierenden Lösungen führen.
              </p>

              <p className="text-secondary leading-relaxed">
                Für Startups bedeutet das: Zugang zu Kapital ohne Verwässerung. Für KMU: Digitalisierung ohne Liquiditätsrisiko. Für alle: mehr Zeit fürs Kerngeschäft, während wir uns um Förderung und Technologie kümmern.
              </p>
            </div>
          }
        />

        {/* Case-Module Section - 3 dark panels */}
        <section className="bg-base-dark">
          <div className="max-w-8xl mx-auto">
            <SectionCard
              title="Für Gründer:innen & Startups"
              href="/gruender"
            >
              <p className="mb-4">
                Von EXIST-Gründerstipendium über INVEST-Zuschuss bis zu ERP-Gründerkrediten: Wir kennen die Förderlandschaft für Startups und wissen, welche Programme zu welcher Entwicklungsphase passen.
              </p>
              <p className="text-muted">
                Beratung, Antragstellung und technische Umsetzung aus einer Hand – damit Sie sich auf Ihr Produkt konzentrieren können.
              </p>
            </SectionCard>

            <SectionCard
              title="Für KMU & Unternehmen"
              href="/kmu"
            >
              <p className="mb-4">
                Digitalisierung ist kein Nice-to-have mehr, sondern Wettbewerbsfaktor. Mit go-digital, Digital Jetzt und regionalen Innovationsprogrammen finanzieren Sie E-Commerce, CRM-Systeme, Automatisierung und KI-Integration förderkonform.
              </p>
              <p className="text-muted">
                Wir übernehmen Antragstellung, Projektmanagement und Entwicklung – Sie erhalten eine fertige, förderfähige Lösung.
              </p>
            </SectionCard>

            <SectionCard
              title="Unsere Methodik"
            >
              <p className="mb-4">
                Unser Prozess folgt drei klaren Phasen: <span className="text-primary">Check</span> (Förderanalyse und Strategie), <span className="text-primary">Antrag</span> (Dokumentation und Einreichung) und <span className="text-primary">Umsetzung</span> (Entwicklung und Projektbegleitung).
              </p>
              <p className="text-muted">
                Jede Phase ist transparent dokumentiert, zeitlich planbar und wird von Experten begleitet, die sowohl Fördermittel als auch Technologie verstehen.
              </p>
            </SectionCard>
          </div>
        </section>

        {/* Quote Section */}
        <QuoteSection
          quote="Digitale Transformation braucht mehr als Technik. Sie braucht Strategie, Finanzierung und Umsetzung aus einer Hand."
        />

        {/* Stats & Trust Section */}
        <section className="bg-surface py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            {/* Horizontal line - constrained to content width */}
            <div className="border-t border-line mb-12 md:mb-16" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              <div className="text-center md:text-left">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">
                  500K+
                </div>
                <p className="font-sans text-base text-secondary">
                  Euro durchschnittliche Fördersumme pro Projekt
                </p>
              </div>

              <div className="text-center md:text-left">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">
                  95%
                </div>
                <p className="font-sans text-base text-secondary">
                  Bewilligungsquote bei unseren Förderanträgen
                </p>
              </div>

              <div className="text-center md:text-left">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">
                  3-6
                </div>
                <p className="font-sans text-base text-secondary">
                  Monate durchschnittliche Projektlaufzeit von Antrag bis Launch
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Partner Network Section */}
        <section className="bg-base-dark py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            {/* Horizontal line - constrained to content width */}
            <div className="border-t border-line mb-12 md:mb-16" />
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary text-center mb-16 md:mb-24">
              Wir sind Ihre Brücke zur Förderung
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 items-center justify-items-center">
              <div className="text-muted text-center">
                <p className="font-sans font-semibold text-lg">KfW</p>
                <p className="font-sans text-sm mt-2">Bundesförderbank</p>
              </div>

              <div className="text-muted text-center">
                <p className="font-sans font-semibold text-lg">BAFA</p>
                <p className="font-sans text-sm mt-2">Bundesamt für Wirtschaft</p>
              </div>

              <div className="text-muted text-center">
                <p className="font-sans font-semibold text-lg">HTI</p>
                <p className="font-sans text-sm mt-2">Hessen Trade & Invest</p>
              </div>

              <div className="text-muted text-center">
                <p className="font-sans font-semibold text-lg">EU</p>
                <p className="font-sans text-sm mt-2">European Funding</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-surface py-32 md:py-40 lg:py-48">
          <div className="max-w-4xl mx-auto px-8 text-center">
            {/* Horizontal line - constrained to content width */}
            <div className="border-t border-line mb-12 md:mb-16" />
            <h2 className="font-sans font-semibold text-xl md:text-display text-primary mb-8">
              Bereit für den nächsten Schritt?
            </h2>

            <p className="font-sans text-base md:text-lg text-secondary mb-12 leading-relaxed">
              Starten Sie mit unserem kostenlosen Förder-Check. In 3 Minuten erfahren Sie, welche Förderprogramme zu Ihrem Projekt passen und wie viel Finanzierung möglich ist.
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
