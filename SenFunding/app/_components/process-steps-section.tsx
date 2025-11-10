'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion, Variants } from 'framer-motion'

export default function ProcessStepsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const shouldReduceMotion = useReducedMotion()

  // Process steps content from spec
  const steps = [
    {
      number: 1,
      icon: 'checklist',
      heading: 'Check',
      description:
        'Mit unserem Förder-Check analysieren wir Ihr Vorhaben und zeigen, welche Förderprogramme passen – unverbindlich und kostenlos.',
    },
    {
      number: 2,
      icon: 'description',
      heading: 'Antrag',
      description:
        'Wir begleiten Sie bei der Antragstellung, liefern alle notwendigen Unterlagen und kommunizieren direkt mit Förderstellen und Banken.',
    },
    {
      number: 3,
      icon: 'settings',
      heading: 'Umsetzung',
      description:
        'Nach der Zusage setzen wir Ihr Projekt um – Website, Plattform oder KI-Tool. Förderfähig, effizient und nachhaltig.',
    },
  ]

  // Line reveal animation variants
  const lineVariants: Variants = {
    hidden: { scaleX: 0, scaleY: 0 },
    visible: {
      scaleX: 1,
      scaleY: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      },
    },
  }

  // Determine animation state
  const animationState = shouldReduceMotion
    ? ('visible' as const)
    : isInView
    ? ('visible' as const)
    : ('hidden' as const)

  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
      aria-labelledby="process-steps-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2
          id="process-steps-heading"
          className="font-mono text-2xl md:text-3xl text-center mb-16"
        >
          Wie wir arbeiten
        </h2>

        {/* Process Steps Container */}
        <div
          ref={ref}
          data-steps="true"
          className="flex flex-col md:flex-row items-start justify-between gap-12 md:gap-8 relative"
        >
          {steps.map((step, index) => (
            <div key={step.number} className="flex flex-1 relative">
              {/* Vertical line for mobile (on left side) */}
              {index < steps.length - 1 && (
                <motion.div
                  data-connecting-line="true"
                  className="absolute left-6 top-12 w-[2px] h-full bg-accent md:hidden"
                  variants={lineVariants}
                  initial="hidden"
                  animate={animationState}
                  style={{ transformOrigin: 'top' }}
                  aria-hidden="true"
                />
              )}

              {/* Horizontal line for desktop (between badges) */}
              {index < steps.length - 1 && (
                <motion.div
                  data-connecting-line="true"
                  className="hidden md:block absolute left-[calc(100%+16px)] top-6 w-[calc(100%-32px)] h-[2px] bg-accent"
                  variants={lineVariants}
                  initial="hidden"
                  animate={animationState}
                  style={{ transformOrigin: 'left' }}
                  aria-hidden="true"
                />
              )}

              {/* Step Content */}
              <article className="flex flex-row md:flex-col items-start md:items-center gap-4 w-full">
                {/* Number Badge */}
                <div className="flex-shrink-0">
                  <div
                    className="bg-accent w-12 h-12 rounded-full flex items-center justify-center relative z-10"
                    aria-label={`Step ${step.number}`}
                  >
                    <span className="font-mono text-white text-xl font-bold" aria-hidden="true">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Icon, Heading, Description */}
                <div className="flex-1 text-left md:text-center">
                  {/* Material Icon - Decorative only */}
                  <div className="mb-4">
                    <span
                      className="material-icons-outlined text-accent"
                      style={{ fontSize: '32px' }}
                      aria-hidden="true"
                    >
                      {step.icon}
                    </span>
                  </div>

                  {/* Heading */}
                  <h3 className="font-bold text-xl mb-2">{step.heading}</h3>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                    {step.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
