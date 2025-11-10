'use client'

import { ReactNode } from 'react'
import Link from 'next/link'

interface SectionCardProps {
  title?: string
  children: ReactNode
  href?: string
  className?: string
}

/**
 * SectionCard - Dark panel component for Tech-Zen Brutalism design
 *
 * Features:
 * - Dark surface (#141414) with 1px top border
 * - Hover state: slight brightness increase
 * - Optional link wrapper
 * - Generous padding
 * - No rounded corners, no shadows
 */
export default function SectionCard({
  title,
  children,
  href,
  className = '',
}: SectionCardProps) {
  const cardContent = (
    <div
      className={`
        bg-surface
        hover:bg-surface-hover
        surface-hover
        p-12 md:p-16 lg:p-24
        ${href ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Horizontal line - at top of card content */}
      <div className="border-t border-line mb-6 md:mb-8 -mx-12 md:-mx-16 lg:-mx-24" />
      {title && (
        <h3 className="font-sans font-semibold text-xl md:text-section text-primary mb-6 md:mb-8">
          {title}
        </h3>
      )}

      <div className="font-sans text-base md:text-lg text-secondary leading-relaxed max-w-2xl">
        {children}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block">
        {cardContent}
      </Link>
    )
  }

  return cardContent
}
