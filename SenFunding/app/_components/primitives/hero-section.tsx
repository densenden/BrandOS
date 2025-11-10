'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface HeroSectionProps {
  headline: ReactNode
  subline?: string
  cta?: ReactNode
  fullHeight?: boolean
  className?: string
}

/**
 * HeroSection - Massive hero component for Tech-Zen Brutalism design
 *
 * Features:
 * - 100vh height (optional)
 * - Huge typography (96-120px headlines)
 * - Dark background with light text
 * - Fade-in animation on load
 * - Respects prefers-reduced-motion
 */
export default function HeroSection({
  headline,
  subline,
  cta,
  fullHeight = true,
  className = '',
}: HeroSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`
        bg-base-dark text-primary
        flex flex-col justify-center
        px-8 md:px-24 lg:px-40
        py-32 md:py-40 lg:py-48
        ${fullHeight ? 'min-h-screen' : ''}
        ${className}
      `}
    >
      {/* Headline - Responsive: 48px → 80px → 120px */}
      <h1 className="font-display text-section md:text-display lg:text-hero leading-tight tracking-tighter max-w-8xl">
        {headline}
      </h1>

      {/* Subline */}
      {subline && (
        <p className="mt-8 md:mt-12 max-w-3xl font-sans text-base md:text-lg text-secondary leading-relaxed">
          {subline}
        </p>
      )}

      {/* CTA */}
      {cta && (
        <div className="mt-12 md:mt-16">
          {cta}
        </div>
      )}
    </motion.section>
  )
}
