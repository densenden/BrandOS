'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function PartnerLogosSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  // Partner logos configuration
  const partners = [
    { name: 'KfW', filename: 'kfw.svg' },
    { name: 'BAFA', filename: 'bafa.svg' },
    { name: 'Hessen Trade & Invest', filename: 'hessen-trade-invest.svg' },
    { name: 'KMU.Digital', filename: 'kmu-digital.svg' },
    { name: 'Stripe', filename: 'stripe.svg' },
    { name: 'Supabase', filename: 'supabase.svg' },
    { name: 'Vercel', filename: 'vercel.svg' },
  ]

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Auto-scroll functionality for mobile
  useEffect(() => {
    if (!isMobile || isPaused || !scrollContainerRef.current) return

    const container = scrollContainerRef.current
    const scrollInterval = setInterval(() => {
      if (container) {
        const scrollAmount = 100
        const maxScroll = container.scrollWidth - container.clientWidth

        if (container.scrollLeft >= maxScroll - 10) {
          // Reset to start when reaching end
          container.scrollTo({ left: 0, behavior: 'smooth' })
        } else {
          container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
        }
      }
    }, 2000) // Scroll every 2 seconds

    return () => clearInterval(scrollInterval)
  }, [isMobile, isPaused])

  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100"
      aria-labelledby="partner-logos-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2
          id="partner-logos-heading"
          className="font-mono text-2xl md:text-3xl text-center mb-12"
        >
          Wir sind Ihre Brücke zur Förderung
        </h2>

        {/* Logo Container - Shows both mobile and desktop versions */}
        <div className="relative">
          {/* Desktop: Flex row with wrap */}
          <div className="hidden md:flex flex-row justify-center items-center gap-12 flex-wrap">
            {partners.map((partner) => (
              <div
                key={partner.filename}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <Image
                  src={`/logos/partners/${partner.filename}`}
                  alt={`${partner.name} logo`}
                  width={120}
                  height={40}
                  loading="lazy"
                  className="max-w-[120px] h-auto"
                />
              </div>
            ))}
          </div>

          {/* Mobile: Horizontal scrolling carousel */}
          <div
            ref={scrollContainerRef}
            data-carousel="true"
            aria-label="Partner logos carousel"
            className="md:hidden flex flex-row gap-8 overflow-x-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x"
            style={{
              WebkitOverflowScrolling: 'touch',
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {partners.map((partner) => (
              <div
                key={partner.filename}
                className="flex-shrink-0 grayscale"
              >
                <Image
                  src={`/logos/partners/${partner.filename}`}
                  alt={`${partner.name} logo`}
                  width={80}
                  height={27}
                  loading="lazy"
                  className="max-w-[80px] h-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
