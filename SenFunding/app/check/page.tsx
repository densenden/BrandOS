'use client'

import { useState } from 'react'
import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import SectionCard from '../_components/primitives/section-card'
import Link from 'next/link'

type Step = 1 | 2 | 3 | 4 | 5

interface FormData {
  companyType: string
  projectType: string
  projectScope: string
  region: string
  timeline: string
}

interface FoerderProgram {
  name: string
  match: number
  description: string
  fundingRange: string
  requirements: string[]
  link: string
}

export default function CheckPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [showResults, setShowResults] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    companyType: '',
    projectType: '',
    projectScope: '',
    region: '',
    timeline: '',
  })

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep((currentStep + 1) as Step)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step)
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.companyType !== ''
      case 2:
        return formData.projectType !== ''
      case 3:
        return formData.projectScope !== ''
      case 4:
        return formData.region !== ''
      case 5:
        return formData.timeline !== ''
      default:
        return false
    }
  }

  // Simple matching logic based on form answers
  const getMatchingPrograms = (): FoerderProgram[] => {
    const programs: FoerderProgram[] = []

    // Startup programs
    if (formData.companyType === 'startup') {
      programs.push({
        name: 'EXIST-Gründerstipendium',
        match: 95,
        description: 'Ideal für technologieorientierte Gründungen aus Hochschulen. Fördert persönliche Stipendien und Sachkosten für bis zu 12 Monate.',
        fundingRange: '50.000€ - 150.000€',
        requirements: [
          'Innovative, wissensbasierte Geschäftsidee',
          'Hochschule als Partner erforderlich',
          'Team mit relevanter Fachexpertise',
          'Maximal 5 Jahre nach Studienabschluss',
        ],
        link: '/gruender#exist',
      })

      programs.push({
        name: 'INVEST – Zuschuss für Wagniskapital',
        match: 90,
        description: 'Erstattet privaten Investoren 25% ihrer Investition. Macht Angel-Finanzierung für beide Seiten attraktiver.',
        fundingRange: 'Bis 62.500€ Zuschuss (bei 250k Investment)',
        requirements: [
          'Unternehmen jünger als 7 Jahre',
          'Innovatives Geschäftsmodell',
          'Privater Investor (natürliche Person)',
          'Mindestinvestition: 10.000€',
        ],
        link: '/gruender#invest',
      })
    }

    // KMU + Digitalization
    if (
      (formData.companyType === 'kmu' || formData.companyType === 'established') &&
      formData.projectType === 'digitalization'
    ) {
      if (formData.projectScope === 'small') {
        programs.push({
          name: 'go-digital',
          match: 92,
          description: 'Ideal für erste Digitalisierungsschritte. Fördert Beratung und Umsetzung in drei Modulen: Markterschließung, Geschäftsprozesse, IT-Sicherheit.',
          fundingRange: 'Bis 16.500€ pro Modul',
          requirements: [
            'Weniger als 100 Mitarbeiter',
            'Sitz in Deutschland',
            'Autorisiertes Beratungsunternehmen erforderlich',
            'Förderquote: 50-70%',
          ],
          link: '/kmu#go-digital',
        })
      }

      programs.push({
        name: 'Digital Jetzt',
        match: 95,
        description: 'Umfassende Förderung für substanzielle Digitalisierungsprojekte. Fördert Software, Hardware, Beratung und Qualifikation.',
        fundingRange: formData.projectScope === 'large' ? '50.000€ - 100.000€' : '20.000€ - 50.000€',
        requirements: [
          'Mindestens 3 Mitarbeiter',
          'Mindestinvestition: 17.000€',
          'Förderquote: 30-50% (nach Unternehmensgröße)',
          'Projektlaufzeit: 12 Monate',
        ],
        link: '/kmu#digital-jetzt',
      })
    }

    // Innovation/R&D projects
    if (formData.projectType === 'innovation') {
      programs.push({
        name: 'Innovationsgutscheine',
        match: 85,
        description: 'Niedrigschwellige Förderung für kleinere Innovations- und F&E-Projekte. Schnelle Bewilligung, unkomplizierter Antrag.',
        fundingRange: '5.000€ - 15.000€',
        requirements: [
          'KMU mit Sitz im jeweiligen Bundesland',
          'Innovatives Vorhaben',
          'Zusammenarbeit mit Forschungseinrichtung (oft)',
          'Keine Vorfinanzierung notwendig',
        ],
        link: '/kmu#innovationsgutscheine',
      })

      if (formData.companyType === 'startup') {
        programs.push({
          name: 'ERP-Gründerkredit',
          match: 80,
          description: 'Zinsgünstiger Kredit für Gründungen und junge Unternehmen. Lange Laufzeiten, niedrige Zinsen, tilgungsfreie Anlaufjahre.',
          fundingRange: 'Bis 25 Mio. € (typisch: 50k - 500k)',
          requirements: [
            'Unternehmen jünger als 5 Jahre',
            'Tragfähiges Geschäftsmodell',
            'Antrag über Hausbank',
            '2 Jahre tilgungsfrei',
          ],
          link: '/gruender#erp',
        })
      }
    }

    // Growth/Expansion projects
    if (formData.projectType === 'expansion' && formData.projectScope !== 'small') {
      programs.push({
        name: 'Regionale Investitionsförderung',
        match: 88,
        description: 'Bundeslandspezifische Programme für substanzielle Investitionen in Digitalisierung, Innovation und Wachstum.',
        fundingRange: '10.000€ - 200.000€ (stark variabel)',
        requirements: [
          'Abhängig vom Bundesland',
          'Substanzielle Investition',
          'Arbeitsplatzerhalt/-schaffung (oft)',
          'Kombinierbar mit Bundesprogrammen',
        ],
        link: '/kmu#regional',
      })
    }

    // Consulting projects
    if (formData.projectType === 'consulting') {
      programs.push({
        name: 'go-digital',
        match: 90,
        description: 'Fördert Beratungsleistungen in Digitalisierung, Markterschließung und IT-Sicherheit durch autorisierte Berater.',
        fundingRange: 'Bis 16.500€ pro Modul',
        requirements: [
          'KMU mit weniger als 100 Mitarbeitern',
          'Autorisiertes Beratungsunternehmen',
          'Förderquote: 50-70%',
          'Schnelle Bewilligung (4 Wochen)',
        ],
        link: '/kmu#go-digital',
      })
    }

    // If no specific matches, add Digital Jetzt as fallback
    if (programs.length === 0) {
      programs.push({
        name: 'Digital Jetzt',
        match: 75,
        description: 'Vielseitiges Förderprogramm für verschiedene Digitalisierungsvorhaben. Flexibel einsetzbar für KMU.',
        fundingRange: '20.000€ - 100.000€',
        requirements: [
          'Mindestens 3 Mitarbeiter',
          'Mindestinvestition: 17.000€',
          'Förderquote: 30-50%',
          'Projektlaufzeit: 12 Monate',
        ],
        link: '/kmu#digital-jetzt',
      })
    }

    return programs.sort((a, b) => b.match - a.match)
  }

  const matchingPrograms = showResults ? getMatchingPrograms() : []

  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline={
            <>
              Förder<span className="text-accent">-Check</span>
            </>
          }
          subline="In 3 Minuten zur Förderempfehlung. Beantworten Sie wenige Fragen und erhalten Sie eine erste Einschätzung, welche Förderprogramme zu Ihrem Projekt passen."
          fullHeight={false}
        />

        {/* Form Section */}
        {!showResults && (
          <section className="bg-surface border-t border-line py-24 md:py-32 lg:py-40">
            <div className="max-w-3xl mx-auto px-8">
              {/* Progress Bar */}
              <div className="mb-16">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-sans text-sm text-muted uppercase tracking-wide">
                    Schritt {currentStep} von 5
                  </span>
                  <span className="font-sans text-sm text-muted">
                    {Math.round((currentStep / 5) * 100)}%
                  </span>
                </div>
                <div className="w-full h-1 bg-line">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${(currentStep / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Company Type */}
              {currentStep === 1 && (
                <div className="space-y-8">
                  <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                    Welcher Unternehmenstyp beschreibt Sie am besten?
                  </h2>

                  <div className="space-y-4">
                    {[
                      { value: 'startup', label: 'Startup / Gründung', desc: 'Unternehmen jünger als 3 Jahre' },
                      { value: 'kmu', label: 'KMU (< 50 Mitarbeiter)', desc: 'Etabliertes kleineres Unternehmen' },
                      { value: 'established', label: 'Etabliertes Unternehmen', desc: 'Mehr als 50 Mitarbeiter' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('companyType', option.value)}
                        className={`
                          relative w-full text-left p-6 md:p-8 border-2 transition-all
                          ${formData.companyType === option.value
                            ? 'bg-surface border-accent shadow-lg'
                            : 'bg-base-dark border-line hover:bg-surface-hover hover:border-accent/50'}
                        `}
                      >
                        {formData.companyType === option.value && (
                          <div className="absolute top-4 right-4 text-accent font-sans text-xl">✓</div>
                        )}
                        <div className={`font-sans font-semibold text-base md:text-lg mb-2 ${formData.companyType === option.value ? 'text-accent' : 'text-primary'}`}>
                          {option.label}
                        </div>
                        <div className="font-sans text-sm text-secondary">
                          {option.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Project Type */}
              {currentStep === 2 && (
                <div className="space-y-8">
                  <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                    Welche Art von Projekt planen Sie?
                  </h2>

                  <div className="space-y-4">
                    {[
                      { value: 'digitalization', label: 'Digitalisierung', desc: 'Software, E-Commerce, Cloud, Automatisierung' },
                      { value: 'innovation', label: 'Innovation / F&E', desc: 'Produktentwicklung, Forschung, Prototypen' },
                      { value: 'expansion', label: 'Expansion / Wachstum', desc: 'Markterschließung, Skalierung, neue Standorte' },
                      { value: 'consulting', label: 'Beratung / Konzeption', desc: 'Strategieentwicklung, Machbarkeitsstudien' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('projectType', option.value)}
                        className={`
                          relative w-full text-left p-6 md:p-8 border-2 transition-all
                          ${formData.projectType === option.value
                            ? 'bg-surface border-accent shadow-lg'
                            : 'bg-base-dark border-line hover:bg-surface-hover hover:border-accent/50'}
                        `}
                      >
                        {formData.projectType === option.value && (
                          <div className="absolute top-4 right-4 text-accent font-sans text-xl">✓</div>
                        )}
                        <div className={`font-sans font-semibold text-base md:text-lg mb-2 ${formData.projectType === option.value ? 'text-accent' : 'text-primary'}`}>
                          {option.label}
                        </div>
                        <div className="font-sans text-sm text-secondary">
                          {option.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Project Scope */}
              {currentStep === 3 && (
                <div className="space-y-8">
                  <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                    Welchen Projektumfang planen Sie?
                  </h2>

                  <div className="space-y-4">
                    {[
                      { value: 'small', label: '< 25.000€', desc: 'Kleineres Projekt, erste Schritte' },
                      { value: 'medium', label: '25.000€ - 100.000€', desc: 'Mittleres Projekt, substanzielle Investition' },
                      { value: 'large', label: '> 100.000€', desc: 'Großes Projekt, umfassende Transformation' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('projectScope', option.value)}
                        className={`
                          relative w-full text-left p-6 md:p-8 border-2 transition-all
                          ${formData.projectScope === option.value
                            ? 'bg-surface border-accent shadow-lg'
                            : 'bg-base-dark border-line hover:bg-surface-hover hover:border-accent/50'}
                        `}
                      >
                        {formData.projectScope === option.value && (
                          <div className="absolute top-4 right-4 text-accent font-sans text-xl">✓</div>
                        )}
                        <div className={`font-sans font-semibold text-base md:text-lg mb-2 ${formData.projectScope === option.value ? 'text-accent' : 'text-primary'}`}>
                          {option.label}
                        </div>
                        <div className="font-sans text-sm text-secondary">
                          {option.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Region */}
              {currentStep === 4 && (
                <div className="space-y-8">
                  <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                    In welchem Bundesland ist Ihr Unternehmen ansässig?
                  </h2>

                  <select
                    value={formData.region}
                    onChange={(e) => handleInputChange('region', e.target.value)}
                    className="w-full p-6 bg-base-dark border border-line text-primary font-sans text-base
                             focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="">Bitte wählen...</option>
                    <option value="bw">Baden-Württemberg</option>
                    <option value="by">Bayern</option>
                    <option value="be">Berlin</option>
                    <option value="bb">Brandenburg</option>
                    <option value="hb">Bremen</option>
                    <option value="hh">Hamburg</option>
                    <option value="he">Hessen</option>
                    <option value="mv">Mecklenburg-Vorpommern</option>
                    <option value="ni">Niedersachsen</option>
                    <option value="nw">Nordrhein-Westfalen</option>
                    <option value="rp">Rheinland-Pfalz</option>
                    <option value="sl">Saarland</option>
                    <option value="sn">Sachsen</option>
                    <option value="st">Sachsen-Anhalt</option>
                    <option value="sh">Schleswig-Holstein</option>
                    <option value="th">Thüringen</option>
                  </select>

                  <p className="font-sans text-sm text-muted">
                    Regionale Förderprogramme variieren nach Bundesland. Wir berücksichtigen dies in unseren Empfehlungen.
                  </p>
                </div>
              )}

              {/* Step 5: Timeline */}
              {currentStep === 5 && (
                <div className="space-y-8">
                  <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                    Wann möchten Sie starten?
                  </h2>

                  <div className="space-y-4">
                    {[
                      { value: 'immediate', label: 'Sofort', desc: 'Projekt soll schnellstmöglich beginnen' },
                      { value: 'soon', label: 'In 3-6 Monaten', desc: 'Mittelfristige Planung' },
                      { value: 'later', label: 'In 6-12 Monaten', desc: 'Langfristige Vorbereitung' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('timeline', option.value)}
                        className={`
                          relative w-full text-left p-6 md:p-8 border-2 transition-all
                          ${formData.timeline === option.value
                            ? 'bg-surface border-accent shadow-lg'
                            : 'bg-base-dark border-line hover:bg-surface-hover hover:border-accent/50'}
                        `}
                      >
                        {formData.timeline === option.value && (
                          <div className="absolute top-4 right-4 text-accent font-sans text-xl">✓</div>
                        )}
                        <div className={`font-sans font-semibold text-base md:text-lg mb-2 ${formData.timeline === option.value ? 'text-accent' : 'text-primary'}`}>
                          {option.label}
                        </div>
                        <div className="font-sans text-sm text-secondary">
                          {option.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-16">
                {currentStep > 1 && (
                  <button
                    onClick={handleBack}
                    className="px-8 py-4 border border-line text-secondary hover:bg-surface-hover transition-colors font-sans text-sm uppercase tracking-wide"
                  >
                    Zurück
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`
                    flex-1 px-8 py-4 font-sans text-sm uppercase tracking-wide transition-colors
                    ${
                      canProceed()
                        ? 'bg-accent text-base-dark hover:bg-accent-dark'
                        : 'bg-surface text-muted cursor-not-allowed'
                    }
                  `}
                >
                  {currentStep === 5 ? 'Ergebnisse anzeigen' : 'Weiter'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Results Section */}
        {showResults && (
          <>
            <section className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40">
              <div className="max-w-6xl mx-auto px-8">
                <div className="text-center mb-16">
                  <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-6">
                    Ihre Förderempfehlungen
                  </h2>
                  <p className="font-sans text-base md:text-lg text-secondary max-w-3xl mx-auto">
                    Basierend auf Ihren Angaben haben wir {matchingPrograms.length} passende Förderprogramme identifiziert.
                    Die Übereinstimmung gibt an, wie gut das Programm zu Ihrem Vorhaben passt.
                  </p>
                </div>

                <div className="space-y-8">
                  {matchingPrograms.map((program, index) => (
                    <div
                      key={index}
                      className="bg-surface border-t border-line p-8 md:p-12"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                        <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-4 md:mb-0">
                          {program.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="font-sans text-sm text-muted uppercase tracking-wide">
                            Übereinstimmung:
                          </span>
                          <span className="font-sans font-bold text-2xl text-accent">
                            {program.match}%
                          </span>
                        </div>
                      </div>

                      <p className="font-sans text-base text-secondary leading-relaxed mb-6">
                        {program.description}
                      </p>

                      <div className="mb-6">
                        <p className="font-sans text-sm text-muted uppercase tracking-wide mb-2">
                          Geschätzte Fördersumme:
                        </p>
                        <p className="font-sans font-semibold text-lg text-accent">
                          {program.fundingRange}
                        </p>
                      </div>

                      <div className="mb-6">
                        <p className="font-sans text-sm text-muted uppercase tracking-wide mb-3">
                          Wichtige Voraussetzungen:
                        </p>
                        <ul className="space-y-2">
                          {program.requirements.map((req, idx) => (
                            <li key={idx} className="font-sans text-sm text-secondary flex items-start">
                              <span className="text-accent mr-3">→</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={program.link}
                        className="inline-block font-sans text-sm text-accent hover:underline uppercase tracking-wide"
                      >
                        Mehr erfahren →
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Contact CTA */}
            <section className="bg-surface border-t border-line py-24 md:py-32">
              <div className="max-w-4xl mx-auto px-8 text-center">
                <h3 className="font-sans font-semibold text-xl md:text-display text-primary mb-6">
                  Persönliche Beratung gewünscht?
                </h3>

                <p className="font-sans text-base md:text-lg text-secondary mb-12 leading-relaxed">
                  Diese Empfehlungen sind ein erster Überblick. Für eine detaillierte Analyse Ihres Projekts und eine
                  maßgeschneiderte Förderstrategie vereinbaren Sie ein kostenloses Beratungsgespräch.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/about#kontakt"
                    className="cta-button inline-block px-12 py-5 bg-accent text-base-dark text-base font-medium uppercase tracking-wide hover:bg-accent-dark transition-colors"
                  >
                    Beratungsgespräch vereinbaren
                  </Link>
                  <a
                    href="mailto:dev@sen.studio"
                    className="inline-block px-12 py-5 border border-line text-primary text-base font-medium uppercase tracking-wide hover:bg-surface-hover transition-colors"
                  >
                    E-Mail senden
                  </a>
                </div>

                <button
                  onClick={() => {
                    setShowResults(false)
                    setCurrentStep(1)
                    setFormData({
                      companyType: '',
                      projectType: '',
                      projectScope: '',
                      region: '',
                      timeline: '',
                    })
                  }}
                  className="mt-12 font-sans text-sm text-secondary hover:text-primary transition-colors"
                >
                  ← Neuen Check starten
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </>
  )
}
