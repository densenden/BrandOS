'use client'

import { motion } from 'framer-motion'

interface QuoteSectionProps {
  quote: string
  author?: string
  className?: string
}

/**
 * QuoteSection - Centered quote component for Tech-Zen Brutalism design
 *
 * Features:
 * - Centered layout
 * - Major Mono Display typography (large)
 * - Gold line above quote (2px)
 * - Optional author attribution
 * - Fade-in on scroll
 */
export default function QuoteSection({
  quote,
  author,
  className = '',
}: QuoteSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`
        bg-base-dark text-primary
        py-32 md:py-40 lg:py-48
        px-8 md:px-24 lg:px-40
        ${className}
      `}
    >
      <div className="max-w-5xl mx-auto">
        {/* Gold line */}
        <div className="w-full h-0.5 bg-accent mb-12 md:mb-16" />

        {/* Quote text - Responsive: 32px → 56px → 72px */}
        <blockquote className="font-display text-2xl md:text-4xl lg:text-[4.5rem] leading-tight tracking-tight text-center">
          "{quote}"
        </blockquote>

        {/* Author */}
        {author && (
          <p className="mt-8 md:mt-12 text-center font-sans text-sm md:text-base text-muted uppercase tracking-wide">
            — {author}
          </p>
        )}
      </div>
    </motion.section>
  )
}
