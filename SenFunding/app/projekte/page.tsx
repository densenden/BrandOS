import Navigation from '../_components/navigation'
import Footer from '../_components/footer'
import HeroSection from '../_components/primitives/hero-section'
import SectionCard from '../_components/primitives/section-card'
import ContentGrid from '../_components/primitives/content-grid'

export default function ProjektePage() {
  const projects = [
    {
      title: 'Fashion E-Commerce Platform',
      company: 'Sustainable Fashion Startup, Berlin',
      industry: 'E-Commerce / Fashion',
      challenge:
        'Eine junge Designerin wollte einen nachhaltigen Online-Marktplatz für lokale Modeproduzenten aufbauen. Die Vision war klar: Transparenz in der Lieferkette, faire Bezahlung für Produzenten, direkter Kundenkontakt. Die Herausforderung: Null technische Expertise, begrenztes Budget und ein stark umkämpfter Markt.',
      solution:
        'Wir entwickelten eine moderne E-Commerce-Plattform mit Next.js und Headless Commerce-Architektur. Die Plattform ermöglicht Vendor-Onboarding, individuelle Vendor-Portale, automatisiertes Fulfillment und transparente Supply-Chain-Darstellung. Digital Jetzt Förderung finanzierte 50% der Entwicklungskosten.',
      funding: 'Digital Jetzt',
      amount: '45.000€',
      duration: '8 Monate',
      results: [
        'Launch mit 25 Vendor-Partnern',
        '500+ Produkte im ersten Monat',
        'Conversion Rate: 3,2% (überdurchschnittlich)',
        'Break-even nach 11 Monaten',
      ],
      technologies: ['Next.js', 'Medusa.js', 'Stripe', 'Supabase', 'Tailwind CSS'],
    },
    {
      title: 'B2B SaaS CRM System',
      company: 'Beratungsunternehmen, München',
      industry: 'Professional Services',
      challenge:
        'Ein mittelständisches Beratungsunternehmen (35 Mitarbeiter) arbeitete noch mit Excel-Listen und E-Mail für Kundenverwaltung. Informationsverlust, keine zentrale Datenbasis, ineffiziente Prozesse. Die Geschäftsführung wollte ein CRM – aber die Angebote von Salesforce & Co. waren zu teuer und zu komplex.',
      solution:
        'Maßgeschneidertes CRM-System, perfekt auf die Prozesse des Unternehmens zugeschnitten. Module: Kontaktmanagement, Projekt-Pipeline, Angebotserstellung, Zeiterfassung, Reporting. Cloud-basiert, mobil-optimiert, einfach bedienbar. go-digital Förderung deckte 70% der Kosten.',
      funding: 'go-digital',
      amount: '16.500€',
      duration: '5 Monate',
      results: [
        'Vollständige Digitalisierung der Kundenprozesse',
        '40% Zeitersparnis in der Angebotserstellung',
        'Zentrale Datenbasis für alle Mitarbeiter',
        'ROI nach 8 Monaten',
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'TypeScript'],
    },
    {
      title: 'Manufacturing Automation',
      company: 'Produktionsunternehmen, Hessen',
      industry: 'Manufacturing / Industry 4.0',
      challenge:
        'Ein familiengeführtes Produktionsunternehmen (80 Mitarbeiter) hatte manuelle Qualitätskontrolle, papierbasierte Auftragsverwaltung und keine Echtzeitdaten aus der Produktion. Fehlerquoten waren hoch, Durchlaufzeiten lang, Planbarkeit schlecht. Modernisierung war überfällig – aber teuer.',
      solution:
        'Implementierung eines IoT-basierten Produktionsmanagementsystems mit Sensordaten-Erfassung, automatisierter Qualitätskontrolle (Bild-KI), digitalem Shopfloor-Management und Echtzeit-Dashboards. Regionale Investitionsförderung (Hessen) plus Digital Jetzt kombinierten wir für maximale Förderung.',
      funding: 'Investitionsförderung Hessen + Digital Jetzt',
      amount: '80.000€',
      duration: '12 Monate',
      results: [
        '60% Reduktion der Fehlerquote',
        '25% schnellere Durchlaufzeiten',
        'Echtzeit-Transparenz über alle Produktionslinien',
        'Investition amortisiert nach 18 Monaten',
      ],
      technologies: ['Python', 'TensorFlow', 'MQTT', 'InfluxDB', 'Grafana', 'React'],
    },
    {
      title: 'HealthTech MVP',
      company: 'Medizintechnik-Startup, Frankfurt',
      industry: 'HealthTech',
      challenge:
        'Drei Biomedizin-Absolventen hatten einen vielversprechenden KI-Algorithmus für Früherkennung entwickelt – aber keine Finanzierung für MVP-Entwicklung und klinische Validierung. Klassisches VC-Funding kam nicht in Frage: zu frühe Phase, zu reguliertes Umfeld, zu wenig Traction.',
      solution:
        'EXIST-Gründerstipendium für 12 Monate, kombiniert mit regionalem Innovationsgutschein für externes Fach-Consulting. Wir entwickelten den MVP, unterstützten bei regulatorischen Anforderungen und begleiteten die ersten Pilotprojekte mit Kliniken. Das Team behielt 100% Ownership.',
      funding: 'EXIST + Innovationsgutschein',
      amount: '135.000€',
      duration: '12 Monate',
      results: [
        'Funktionierender MVP mit CE-Kennzeichnung',
        'Pilotkunden aus 2 Kliniken',
        'Erfolgreiche Series A (2 Mio. €)',
        'Team behielt volle Kontrolle während Entwicklung',
      ],
      technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'AWS', 'Docker'],
    },
    {
      title: 'EdTech Platform',
      company: 'Bildungsanbieter, Hamburg',
      industry: 'Education Technology',
      challenge:
        'Ein etablierter Weiterbildungsanbieter (20 Jahre am Markt) wollte sein Präsenzangebot digital erweitern. Corona hatte gezeigt: Online-Lernen ist kein Trend, sondern Standard. Doch die bisherige Lösung (Zoom + PDF) war unprofessionell und nicht skalierbar.',
      solution:
        'Entwicklung einer vollwertigen Learning-Management-Plattform mit Video-Hosting, interaktiven Kursen, Zertifizierungen, Community-Features und Analytics. Die Plattform ist White-Label-fähig und wird mittlerweile auch an andere Bildungsanbieter lizenziert. Digital Jetzt förderte die Entwicklung.',
      funding: 'Digital Jetzt',
      amount: '65.000€',
      duration: '9 Monate',
      results: [
        '1.200+ aktive Nutzer im ersten Jahr',
        'Neue Umsatzquelle durch Plattform-Lizenzierung',
        '70% höhere Kursabschlussrate als bei Zoom',
        'Expansion in neue Themenbereiche möglich',
      ],
      technologies: ['Next.js', 'Supabase', 'Mux', 'Stripe', 'Tailwind CSS'],
    },
    {
      title: 'Logistics Optimization',
      company: 'Logistikunternehmen, NRW',
      industry: 'Logistics / Supply Chain',
      challenge:
        'Ein regionaler Logistikdienstleister (50 Mitarbeiter, 30 Fahrzeuge) hatte ineffiziente Routenplanung, manuelle Disposition und keine Echtzeit-Kommunikation mit Fahrern. Leerfahrten waren hoch, Auslastung suboptimal, Kundenzufriedenheit mittelmäßig.',
      solution:
        'Implementierung eines KI-gestützten Routing- und Dispositionssystems mit Echtzeit-Tracking, automatisierter Tourenoptimierung und mobiler Fahrer-App. Das System berücksichtigt Verkehrsdaten, Zeitfenster, Fahrzeugkapazitäten und optimiert kontinuierlich. Innovationsgutschein NRW finanzierte die Konzeptphase, go-digital die Umsetzung.',
      funding: 'Innovationsgutschein + go-digital',
      amount: '28.500€',
      duration: '6 Monate',
      results: [
        '35% Reduktion der Leerfahrten',
        '20% höhere Fahrzeugauslastung',
        'Kundenzufriedenheit von 3,5 auf 4,6 (von 5) gestiegen',
        'ROI nach 9 Monaten',
      ],
      technologies: ['React Native', 'Node.js', 'Google Maps API', 'PostgreSQL', 'Redis'],
    },
  ]

  return (
    <>
      <Navigation />

      <main>
        <HeroSection
          headline={
            <>
              Projekte & <span className="text-accent">Partner</span>
            </>
          }
          subline="Erfolgreiche Förderungen in der Praxis. Einblicke in realisierte Projekte und unser Partnernetzwerk."
          fullHeight={false}
        />

        {/* Projects Section */}
        <section className="bg-surface border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary mb-16">
              Realisierte Projekte
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-base-dark border-t border-line p-8 md:p-12 hover:bg-surface transition-colors"
                >
                  {/* Industry Tag */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-surface text-accent text-xs uppercase tracking-wide font-sans">
                      {project.industry}
                    </span>
                  </div>

                  {/* Title & Company */}
                  <h3 className="font-sans font-semibold text-lg md:text-xl text-primary mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-muted mb-6">{project.company}</p>

                  {/* Challenge */}
                  <div className="mb-6">
                    <h4 className="font-sans font-semibold text-sm text-primary uppercase tracking-wide mb-3">
                      Challenge
                    </h4>
                    <p className="font-sans text-sm text-secondary leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h4 className="font-sans font-semibold text-sm text-primary uppercase tracking-wide mb-3">
                      Solution
                    </h4>
                    <p className="font-sans text-sm text-secondary leading-relaxed">
                      {project.solution}
                    </p>
                  </div>

                  {/* Funding Info */}
                  <div className="mb-6 pb-6 border-b border-line">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="font-sans text-xs text-muted uppercase tracking-wide mb-1">
                          Programm
                        </p>
                        <p className="font-sans text-sm text-secondary">{project.funding}</p>
                      </div>
                      <div>
                        <p className="font-sans text-xs text-muted uppercase tracking-wide mb-1">
                          Förderung
                        </p>
                        <p className="font-sans font-semibold text-sm text-accent">{project.amount}</p>
                      </div>
                      <div>
                        <p className="font-sans text-xs text-muted uppercase tracking-wide mb-1">
                          Dauer
                        </p>
                        <p className="font-sans text-sm text-secondary">{project.duration}</p>
                      </div>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-6">
                    <h4 className="font-sans font-semibold text-sm text-primary uppercase tracking-wide mb-3">
                      Results
                    </h4>
                    <ul className="space-y-2">
                      {project.results.map((result, idx) => (
                        <li
                          key={idx}
                          className="font-sans text-sm text-secondary flex items-start"
                        >
                          <span className="text-accent mr-2">→</span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <p className="font-sans text-xs text-muted uppercase tracking-wide mb-3">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 border border-line text-secondary text-xs font-sans"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner Network Section */}
        <ContentGrid
          left={
            <div className="space-y-12">
              <h2 className="font-sans font-semibold text-xl md:text-section text-primary">
                Partnernetzwerk
              </h2>

              <div>
                <h3 className="font-sans font-semibold text-lg text-primary mb-6">Fördergeber</h3>
                <div className="space-y-6">
                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">KfW Bankengruppe</p>
                    <p className="font-sans text-sm text-muted">
                      Deutschlands größte Förderbank. Partner für ERP-Gründerkredite und
                      Innovationsfinanzierung.
                    </p>
                  </div>

                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">
                      BAFA (Bundesamt für Wirtschaft und Ausfuhrkontrolle)
                    </p>
                    <p className="font-sans text-sm text-muted">
                      Zuständig für go-digital, Digital Jetzt und weitere Digitalisierungsprogramme.
                    </p>
                  </div>

                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">
                      Hessen Trade & Invest
                    </p>
                    <p className="font-sans text-sm text-muted">
                      Wirtschaftsförderung des Landes Hessen. Partner für regionale Innovationsförderung.
                    </p>
                  </div>

                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">EXIST</p>
                    <p className="font-sans text-sm text-muted">
                      Bundesweites Gründungsprogramm für Hochschul-Ausgründungen und wissensbasierte Startups.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-sans font-semibold text-lg text-primary mb-6">Technologie-Partner</h3>
                <div className="space-y-6">
                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">Vercel</p>
                    <p className="font-sans text-sm text-muted">
                      Hosting-Plattform für moderne Web-Anwendungen. Optimale Performance und
                      Developer Experience.
                    </p>
                  </div>

                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">Supabase</p>
                    <p className="font-sans text-sm text-muted">
                      Open-Source Backend-as-a-Service. Datenbank, Auth, Storage und Real-time in einem.
                    </p>
                  </div>

                  <div>
                    <p className="font-sans font-semibold text-base text-secondary mb-2">Stripe</p>
                    <p className="font-sans text-sm text-muted">
                      Payment-Infrastruktur für moderne Unternehmen. Sichere, skalierbare
                      Zahlungsabwicklung.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        {/* Statistics Section */}
        <section className="bg-base-dark border-t border-line py-24 md:py-32 lg:py-40">
          <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40">
            <h2 className="font-sans font-semibold text-xl md:text-section text-primary text-center mb-16 md:mb-24">
              In Zahlen
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">
                  12,5 Mio. €
                </div>
                <p className="font-sans text-sm text-muted uppercase tracking-wide">
                  Gesamtfördersumme vermittelt
                </p>
              </div>

              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">120+</div>
                <p className="font-sans text-sm text-muted uppercase tracking-wide">
                  Erfolgreich bewilligte Anträge
                </p>
              </div>

              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">95%</div>
                <p className="font-sans text-sm text-muted uppercase tracking-wide">
                  Bewilligungsquote
                </p>
              </div>

              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-accent mb-4">4,8/5</div>
                <p className="font-sans text-sm text-muted uppercase tracking-wide">
                  Kundenzufriedenheit
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
