import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import SectionCard from '../_components/primitives/section-card'
import Link from 'next/link'

export default function BlogPage() {
  const featuredArticle = {
    category: 'FÖRDERUNG',
    title: 'Digital Jetzt 2025: Alle Förderdetails im Überblick',
    excerpt:
      'Das Digital Jetzt Programm wurde für 2025 verlängert und aufgestockt. Wir erklären alle Änderungen, neue Förderschwerpunkte und wie Sie jetzt von den verbesserten Konditionen profitieren können.',
    readTime: '8 Min.',
    date: '15. November 2024',
  }

  const articles = [
    {
      category: 'FÖRDERUNG',
      title: 'EXIST-Gründerstipendium: Der komplette Leitfaden',
      excerpt:
        'Alles, was Gründer:innen über das EXIST-Programm wissen müssen. Von Voraussetzungen über Antragstellung bis zur erfolgreichen Bewilligung. Ein Schritt-für-Schritt-Guide.',
      readTime: '12 Min.',
      date: '10. November 2024',
    },
    {
      category: 'FÖRDERUNG',
      title: 'Förderfähige Kosten: Was wird finanziert?',
      excerpt:
        'Ein detaillierter Überblick über förderfähige Kostenarten bei Digitalisierungsprojekten. Welche Ausgaben werden anerkannt? Welche nicht? Und wie dokumentiert man korrekt?',
      readTime: '6 Min.',
      date: '5. November 2024',
    },
    {
      category: 'STARTUP-WISSEN',
      title: 'Von der Idee zum Antrag: Timeline und Meilensteine',
      excerpt:
        'Wie lange dauert der Weg von der ersten Idee bis zur Förderbewilligung? Wir zeigen realistische Timelines, kritische Pfade und häufige Verzögerungen – und wie Sie diese vermeiden.',
      readTime: '10 Min.',
      date: '1. November 2024',
    },
    {
      category: 'DIGITALISIERUNG',
      title: 'KI-Projekte fördern lassen: Programme und Strategien',
      excerpt:
        'Künstliche Intelligenz strategisch finanzieren. Welche Förderprogramme eignen sich für KI-Vorhaben? Welche Anforderungen gibt es? Und wie überzeugt man Gutachter von innovativen Technologien?',
      readTime: '9 Min.',
      date: '28. Oktober 2024',
    },
    {
      category: 'FÖRDERUNG',
      title: 'go-digital vs. Digital Jetzt: Der Vergleich',
      excerpt:
        'Beide Programme fördern Digitalisierung – aber welches passt zu Ihrem Unternehmen? Wir vergleichen Förderquoten, Anforderungen, Prozesse und typische Anwendungsfälle.',
      readTime: '7 Min.',
      date: '22. Oktober 2024',
    },
    {
      category: 'STARTUP-WISSEN',
      title: 'INVEST-Zuschuss: So überzeugen Sie Angel-Investoren',
      excerpt:
        'Der INVEST-Zuschuss macht Angel-Investments attraktiver – für beide Seiten. Aber wie findet man die richtigen Investoren? Und wie strukturiert man Deals optimal?',
      readTime: '11 Min.',
      date: '18. Oktober 2024',
    },
    {
      category: 'DIGITALISIERUNG',
      title: 'E-Commerce fördern: Von der Idee zum Shop',
      excerpt:
        'E-Commerce-Projekte sind perfekt für Förderung geeignet. Wir zeigen den kompletten Prozess: Konzeption, Antrag, Entwicklung, Launch – und typische Stolpersteine.',
      readTime: '8 Min.',
      date: '12. Oktober 2024',
    },
    {
      category: 'FÖRDERUNG',
      title: 'Regionale Förderprogramme: Unterschätzte Goldgruben',
      excerpt:
        'Neben Bundesprogrammen gibt es hunderte regionale Förderungen. Viele sind großzügiger und unkomplizierter als nationale Programme – aber kaum bekannt. Ein Überblick.',
      readTime: '9 Min.',
      date: '5. Oktober 2024',
    },
  ]

  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline={
            <>
              Förder<span className="text-accent">bibliothek</span>
            </>
          }
          subline="Wissen, Insights und Updates zu Förderprogrammen, Digitalisierung und Innovation."
          fullHeight={false}
        />

        {/* Featured Article */}
        <section className="bg-surface border-t border-accent py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              {/* Image Placeholder */}
              <div className="bg-base-dark border-t border-line aspect-video flex items-center justify-center">
                <span className="font-sans font-semibold text-muted text-sm uppercase tracking-wide">
                  Featured Image
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-accent text-base-dark text-xs uppercase tracking-wide font-sans mb-4">
                    {featuredArticle.category}
                  </span>
                </div>

                <h2 className="font-sans font-semibold text-2xl md:text-4xl lg:text-5xl text-primary leading-tight">
                  {featuredArticle.title}
                </h2>

                <p className="font-sans text-base md:text-lg text-secondary leading-relaxed">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex items-center gap-4 text-sm text-muted font-sans">
                  <span>{featuredArticle.readTime} Lesezeit</span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                </div>

                <div>
                  <Link
                    href="#"
                    className="inline-block font-sans text-accent hover:underline uppercase tracking-wide text-sm"
                  >
                    Artikel lesen →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Alle Artikel
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <div
                  key={index}
                  className="bg-surface border-t border-line p-8 hover:bg-surface-hover transition-colors"
                >
                  {/* Category Badge */}
                  <div className="mb-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs uppercase tracking-wide font-sans ${
                        article.category === 'FÖRDERUNG'
                          ? 'bg-accent text-base-dark'
                          : article.category === 'DIGITALISIERUNG'
                          ? 'bg-primary text-base-dark'
                          : 'bg-line text-primary'
                      }`}
                    >
                      {article.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-4 leading-tight">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="font-sans text-sm text-secondary leading-relaxed mb-6">
                    {article.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-muted font-sans mb-4 pb-4 border-b border-line">
                    <span>{article.readTime} Lesezeit</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  {/* Read Link */}
                  <Link
                    href="#"
                    className="inline-block font-sans text-accent hover:underline uppercase tracking-wide text-xs"
                  >
                    Lesen →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Overview */}
        <section className="bg-surface border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Kategorien
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <SectionCard>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-accent flex items-center justify-center">
                    <span className="font-sans font-bold text-base-dark text-xl">F</span>
                  </div>
                  <h3 className="font-sans font-semibold text-lg text-primary">Förderprogramme</h3>
                  <p className="font-sans text-sm text-secondary leading-relaxed">
                    Detaillierte Guides zu EXIST, Digital Jetzt, go-digital, INVEST und weiteren
                    Programmen. Voraussetzungen, Prozesse, Best Practices.
                  </p>
                  <Link
                    href="#"
                    className="inline-block font-sans text-accent hover:underline uppercase tracking-wide text-xs"
                  >
                    Alle Artikel →
                  </Link>
                </div>
              </SectionCard>

              <SectionCard>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center">
                    <span className="font-sans font-bold text-base-dark text-xl">D</span>
                  </div>
                  <h3 className="font-sans font-semibold text-lg text-primary">Digitalisierung</h3>
                  <p className="font-sans text-sm text-secondary leading-relaxed">
                    E-Commerce, CRM-Systeme, KI-Integration, Cloud-Migration – konkrete Projektbeispiele
                    und technische Insights.
                  </p>
                  <Link
                    href="#"
                    className="inline-block font-sans text-accent hover:underline uppercase tracking-wide text-xs"
                  >
                    Alle Artikel →
                  </Link>
                </div>
              </SectionCard>

              <SectionCard>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-line flex items-center justify-center">
                    <span className="font-sans font-bold text-primary text-xl">S</span>
                  </div>
                  <h3 className="font-sans font-semibold text-lg text-primary">Startup-Wissen</h3>
                  <p className="font-sans text-sm text-secondary leading-relaxed">
                    Von der Gründung bis zur Series A. Finanzierung, Team-Building, Produkt-Development und
                    Skalierung.
                  </p>
                  <Link
                    href="#"
                    className="inline-block font-sans text-accent hover:underline uppercase tracking-wide text-xs"
                  >
                    Alle Artikel →
                  </Link>
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* Newsletter CTA (Optional) */}
        <section className="bg-base-dark border-t border-line py-24 md:py-32">
          <div className="max-w-3xl mx-auto px-8 text-center">
            <h3 className="font-sans font-semibold text-xl md:text-display text-primary mb-6">
              Förder-Updates per E-Mail
            </h3>

            <p className="font-sans text-base md:text-lg text-secondary mb-12 leading-relaxed">
              Erhalten Sie monatlich Updates zu neuen Förderprogrammen, Änderungen bei bestehenden
              Programmen und exklusive Insights aus unserer Praxis.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                className="flex-1 px-6 py-4 bg-surface border border-line text-primary font-sans text-base
                         focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-accent text-base-dark font-sans text-sm uppercase tracking-wide
                         hover:bg-accent-dark transition-colors whitespace-nowrap"
              >
                Anmelden
              </button>
            </form>

            <p className="font-sans text-xs text-muted mt-6">
              Kein Spam. Jederzeit abmelden. Datenschutz ist uns wichtig.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
