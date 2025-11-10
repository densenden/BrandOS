'use client'

import Link from 'next/link'

interface FeatureBlockProps {
  icon: string
  heading: string
  description: string
  link: string
}

export default function FeatureBlock({
  icon,
  heading,
  description,
  link,
}: FeatureBlockProps) {
  return (
    <Link
      href={link}
      className="block border border-gray-200 rounded-lg p-8 transition-colors duration-300 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* Icon - Material Icons thin style */}
      <div className="mb-6">
        <span
          className="material-icons-outlined text-accent"
          style={{ fontSize: '40px' }}
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>

      {/* Heading */}
      <h3 className="font-bold text-xl text-black mb-4">{heading}</h3>

      {/* Description */}
      <p className="text-gray-700 text-base leading-relaxed">{description}</p>
    </Link>
  )
}
