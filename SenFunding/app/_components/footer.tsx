import Link from 'next/link'
import { APP_NAME, APP_EMAIL } from '@/lib/config'

export default function Footer() {
  return (
    <footer className="bg-base-dark border-t-2 border-accent">
      <div className="max-w-8xl mx-auto px-8 md:px-24 lg:px-40 py-16 md:py-24">
        {/* 2-column grid on desktop, single column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Column 1 - Kontakt */}
          <div>
            <h3 className="font-sans font-semibold text-sm uppercase tracking-wide mb-6 text-muted">
              Kontakt
            </h3>
            <div className="space-y-3 font-sans text-base">
              <div>
                <a
                  href={`mailto:${APP_EMAIL}`}
                  className="text-secondary hover:text-primary transition-colors"
                >
                  {APP_EMAIL}
                </a>
              </div>
              <div>
                <a
                  href="tel:+4969123456789"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  +49 (0) 69 123 456 789
                </a>
              </div>
              <div>
                <p className="text-secondary">Frankfurt am Main, Deutschland</p>
              </div>
            </div>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h3 className="font-sans font-semibold text-sm uppercase tracking-wide mb-6 text-muted">
              Navigation
            </h3>
            <nav className="space-y-3 font-sans text-base">
              <div>
                <Link
                  href="/gruender"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Für Gründer:innen
                </Link>
              </div>
              <div>
                <Link
                  href="/kmu"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Für KMU
                </Link>
              </div>
              <div>
                <Link
                  href="/check"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Förder-Check
                </Link>
              </div>
              <div>
                <Link
                  href="/projekte"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Projekte
                </Link>
              </div>
              <div>
                <Link
                  href="/about"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Über uns
                </Link>
              </div>
              <div>
                <Link
                  href="/blog"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Blog
                </Link>
              </div>

              {/* Legal links with separator */}
              <div className="border-t border-line pt-4 mt-4 space-y-3">
                <div>
                  <Link
                    href="/impressum"
                    className="text-muted hover:text-secondary transition-colors text-sm"
                  >
                    Impressum
                  </Link>
                </div>
                <div>
                  <Link
                    href="/datenschutz"
                    className="text-muted hover:text-secondary transition-colors text-sm"
                  >
                    Datenschutz
                  </Link>
                </div>
                <div>
                  <Link
                    href="/agb"
                    className="text-muted hover:text-secondary transition-colors text-sm"
                  >
                    AGB
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* Copyright line */}
        <div className="border-t border-line mt-12 pt-12">
          <p className="text-center text-sm text-muted font-sans">
            © 2025 {APP_NAME} | Ein Projekt von{' '}
            <a
              href="https://sen.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Studio Sen
            </a>{' '}
            | Alle Rechte vorbehalten
          </p>
        </div>
      </div>
    </footer>
  )
}
