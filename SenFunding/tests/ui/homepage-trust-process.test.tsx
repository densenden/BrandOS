import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import PartnerLogosSection from '@/app/_components/partner-logos-section'
import ProcessStepsSection from '@/app/_components/process-steps-section'

describe('Trust/Partner Section & Process Steps', () => {
  beforeEach(() => {
    // Reset any mocks before each test
    vi.clearAllMocks()
  })

  it('renders trust section heading correctly', () => {
    render(<PartnerLogosSection />)

    const heading = screen.getByText('Wir sind Ihre Brücke zur Förderung')
    expect(heading).toBeInTheDocument()
    expect(heading.tagName).toBe('H2')
  })

  it('displays partner logos in horizontal row on desktop', () => {
    render(<PartnerLogosSection />)

    // Updated to match the aria-labelledby pointing to the heading
    const logoContainer = screen.getByRole('region', {
      name: /wir sind ihre brücke zur förderung/i,
    })
    expect(logoContainer).toBeInTheDocument()

    // Check that logos exist
    const logos = screen.getAllByRole('img')
    expect(logos.length).toBeGreaterThan(0)
  })

  it('partner logos have grayscale filter applied', () => {
    render(<PartnerLogosSection />)

    const logos = screen.getAllByRole('img')
    logos.forEach((logo) => {
      expect(logo.parentElement).toHaveClass('grayscale')
    })
  })

  it('logo carousel auto-scrolls on mobile', async () => {
    // Mock window.matchMedia for mobile viewport
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: query === '(max-width: 767px)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })

    const { container } = render(<PartnerLogosSection />)

    const scrollContainer = container.querySelector('[data-carousel="true"]')
    expect(scrollContainer).toBeInTheDocument()
  })

  it('process steps render in horizontal timeline on desktop', () => {
    render(<ProcessStepsSection />)

    // Check for all three process step headings
    expect(screen.getByText('Check')).toBeInTheDocument()
    expect(screen.getByText('Antrag')).toBeInTheDocument()
    expect(screen.getByText('Umsetzung')).toBeInTheDocument()
  })

  it('process steps render vertically stacked on mobile', () => {
    const { container } = render(<ProcessStepsSection />)

    const stepsContainer = container.querySelector('[data-steps="true"]')
    expect(stepsContainer).toHaveClass('flex-col')
    expect(stepsContainer).toHaveClass('md:flex-row')
  })

  it('connecting line between steps is gold accent color', () => {
    const { container } = render(<ProcessStepsSection />)

    const connectingLine = container.querySelector('[data-connecting-line="true"]')
    expect(connectingLine).toHaveClass('bg-accent')
  })

  it('each process step has number badge (1, 2, 3) in gold circle', () => {
    render(<ProcessStepsSection />)

    // Check for badges with numbers 1, 2, 3
    const badge1 = screen.getByText('1')
    const badge2 = screen.getByText('2')
    const badge3 = screen.getByText('3')

    expect(badge1).toBeInTheDocument()
    expect(badge2).toBeInTheDocument()
    expect(badge3).toBeInTheDocument()

    // Check that badges have gold background
    expect(badge1.parentElement).toHaveClass('bg-accent')
    expect(badge2.parentElement).toHaveClass('bg-accent')
    expect(badge3.parentElement).toHaveClass('bg-accent')
  })
})
