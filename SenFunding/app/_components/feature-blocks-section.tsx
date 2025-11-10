'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion, Variants } from 'framer-motion'
import FeatureBlock from './feature-block'

export default function FeatureBlocksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const shouldReduceMotion = useReducedMotion()

  // Feature blocks content from spec
  const features = [
    {
      icon: 'rocket_launch',
      heading: 'Für Gründer:innen',
      description:
        'Wir helfen Startups, die passende Förderung für ihren digitalen Start zu finden – und setzen die Projekte direkt um. Von der ersten Idee bis zum Go-Live, alles aus einer Hand.',
      link: '/gruender',
    },
    {
      icon: 'business',
      heading: 'Für KMU',
      description:
        'Wir begleiten Unternehmen bei der digitalen Transformation – mit förderfähigen Konzepten, Automatisierung und KI-Lösungen. Effizient, skalierbar und auf Wachstum ausgelegt.',
      link: '/kmu',
    },
    {
      icon: 'build',
      heading: 'Unsere Tools',
      description:
        'Unser Förder-Check, CRM und Partner-Dashboard vereinfachen jeden Schritt – vom Antrag bis zur Umsetzung. So wird Digitalisierung planbar und transparent.',
      link: '/tools',
    },
  ]

  // Container variants for stagger effect
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  // Individual card variants
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      },
    },
  }

  // If motion should be reduced, skip animation
  const animationState = shouldReduceMotion
    ? ('visible' as const)
    : isInView
    ? ('visible' as const)
    : ('hidden' as const)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={animationState}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
      >
        {features.map((feature) => (
          <motion.div key={feature.link} variants={cardVariants}>
            <FeatureBlock
              icon={feature.icon}
              heading={feature.heading}
              description={feature.description}
              link={feature.link}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
