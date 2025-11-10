'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, Variants } from 'framer-motion'

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const [mounted, setMounted] = useState(false)

  // Ensure component is mounted to avoid hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

  // Animation variants
  const heroVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      }
    },
  }

  // If motion should be reduced, skip animation
  const animationProps = shouldReduceMotion
    ? { initial: 'visible' as const, animate: 'visible' as const }
    : {
        initial: 'hidden' as const,
        animate: mounted ? ('visible' as const) : ('hidden' as const),
      }

  return (
    <section className="min-h-[80vh] md:min-h-[80vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-white">
      <motion.div
        variants={heroVariants}
        {...animationProps}
        className="max-w-4xl"
      >
        {/* H1 Headline */}
        <h1 className="font-mono text-3xl md:text-5xl font-bold mb-6 text-black">
          Förderung trifft Flow.
        </h1>

        {/* Subline Text (Option A from spec) */}
        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
          Wir verbinden Förderberatung mit Umsetzungskraft. Von der Idee bis zur
          digitalen Lösung – klar, effizient und förderfähig.
        </p>

        {/* Primary CTA Button - with hover animations */}
        <Link
          href="/check"
          className="cta-button inline-block px-8 py-4 bg-accent text-black text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-accent/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Jetzt Förder-Check starten
        </Link>
      </motion.div>
    </section>
  )
}
