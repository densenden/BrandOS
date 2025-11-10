import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import HeroSection from '@/app/_components/hero-section'
import FeatureBlock from '@/app/_components/feature-block'
import FeatureBlocksSection from '@/app/_components/feature-blocks-section'

describe('Hero Section & Feature Blocks', () => {
  beforeEach(() => {
    // Reset any mocks before each test
    vi.clearAllMocks()
  })

  it('renders hero section with correct headline', () => {
    render(<HeroSection />)

    const headline = screen.getByText('Förderung trifft Flow.')
    expect(headline).toBeInTheDocument()
    expect(headline.tagName).toBe('H1')
  })

  it('renders hero subline text from spec Option A', () => {
    render(<HeroSection />)

    const subline = screen.getByText(
      /Wir verbinden Förderberatung mit Umsetzungskraft/i
    )
    expect(subline).toBeInTheDocument()
  })

  it('renders hero CTA button linking to /check with gold background', () => {
    render(<HeroSection />)

    const ctaButton = screen.getByText('Jetzt Förder-Check starten')
    expect(ctaButton).toBeInTheDocument()

    const ctaLink = ctaButton.closest('a')
    expect(ctaLink).toHaveAttribute('href', '/check')
    expect(ctaLink).toHaveClass('bg-accent')
  })

  it('hero section has minimum 80vh height on desktop', () => {
    const { container } = render(<HeroSection />)

    const heroSection = container.querySelector('section')
    expect(heroSection).toHaveClass('min-h-[80vh]')
  })

  it('renders feature blocks grid with 3 cards', () => {
    render(<FeatureBlocksSection />)

    // Check for all three feature block headings
    expect(screen.getByText('Für Gründer:innen')).toBeInTheDocument()
    expect(screen.getByText('Für KMU')).toBeInTheDocument()
    expect(screen.getByText('Unsere Tools')).toBeInTheDocument()
  })

  it('feature block has hover state with gold border', () => {
    render(
      <FeatureBlock
        icon="rocket_launch"
        heading="Test Block"
        description="Test description"
        link="/test"
      />
    )

    const card = screen.getByText('Test Block').closest('a')
    expect(card).toHaveClass('border')
    expect(card).toHaveClass('hover:border-accent')
  })

  it('each feature block links to correct route', () => {
    render(<FeatureBlocksSection />)

    const gruenderLink = screen.getByText('Für Gründer:innen').closest('a')
    const kmuLink = screen.getByText('Für KMU').closest('a')
    const toolsLink = screen.getByText('Unsere Tools').closest('a')

    expect(gruenderLink).toHaveAttribute('href', '/gruender')
    expect(kmuLink).toHaveAttribute('href', '/kmu')
    expect(toolsLink).toHaveAttribute('href', '/tools')
  })
})
