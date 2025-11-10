'use client'

import { ReactNode } from 'react'

interface ContentGridProps {
  left: ReactNode
  right?: ReactNode
  reverse?: boolean
  className?: string
}

/**
 * ContentGrid - 2-column grid component for Tech-Zen Brutalism design
 *
 * Features:
 * - Asymmetric layout (text left, space/visual right)
 * - Responsive: stacks on mobile, 2-column on desktop
 * - Optional reverse layout
 * - Line separator (#2A2A2A)
 */
export default function ContentGrid({
  left,
  right,
  reverse = false,
  className = '',
}: ContentGridProps) {
  return (
    <div
      className={`
        bg-surface
        px-8 md:px-24 lg:px-40
        py-24 md:py-32 lg:py-40
        ${className}
      `}
    >
      <div className={`
        max-w-8xl mx-auto
      `}>
        {/* Horizontal line - constrained to content width */}
        <div className="border-t border-line mb-12 md:mb-16" />

        <div className={`
          grid grid-cols-1 lg:grid-cols-2
          gap-12 md:gap-16 lg:gap-24
          ${reverse ? 'lg:flex-row-reverse' : ''}
        `}>
        {/* Left column - Main content */}
        <div className={`
          font-sans text-base md:text-lg text-secondary leading-relaxed
          ${reverse ? 'lg:order-2' : 'lg:order-1'}
        `}>
          {left}
        </div>

        {/* Right column - Visual or empty space */}
        <div className={`
          ${reverse ? 'lg:order-1' : 'lg:order-2'}
          ${!right ? 'hidden lg:block' : ''}
        `}>
          {right || (
            /* Empty space with subtle line */
            <div className="h-full border-l border-line opacity-20" />
          )}
        </div>
      </div>
      </div>
    </div>
  )
}
