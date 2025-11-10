import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Navigation from '@/app/_components/navigation'

describe('Navigation Component', () => {
  beforeEach(() => {
    // Reset any mocks before each test
    vi.clearAllMocks()
  })

  it('renders navigation with correct links', () => {
    render(<Navigation />)

    // Check that all navigation links are present
    expect(screen.getByText('Für Gründer:innen')).toBeInTheDocument()
    expect(screen.getByText('Für KMU')).toBeInTheDocument()
    expect(screen.getByText('Projekte')).toBeInTheDocument()
    expect(screen.getByText('Über uns')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
  })

  it('renders logo/brand name that links to home', () => {
    render(<Navigation />)

    const logo = screen.getByText('SenFunding')
    expect(logo).toBeInTheDocument()

    // Check that logo is wrapped in a link to /
    const logoLink = logo.closest('a')
    expect(logoLink).toHaveAttribute('href', '/')
  })

  it('renders CTA button that links to /check', () => {
    render(<Navigation />)

    const ctaButton = screen.getByText('Förder-Check starten')
    expect(ctaButton).toBeInTheDocument()

    // Check that CTA button links to /check
    const ctaLink = ctaButton.closest('a')
    expect(ctaLink).toHaveAttribute('href', '/check')
  })

  it('has sticky positioning with white background and border', () => {
    const { container } = render(<Navigation />)

    const nav = container.querySelector('nav')
    expect(nav).toHaveClass('sticky')
    expect(nav).toHaveClass('bg-white')
    expect(nav).toHaveClass('border-b')
  })

  it('renders hamburger menu button on mobile', () => {
    render(<Navigation />)

    // Hamburger button should be present (hidden on desktop via CSS)
    const hamburgerButton = screen.getByLabelText('Toggle navigation menu')
    expect(hamburgerButton).toBeInTheDocument()
  })

  it('supports keyboard navigation', () => {
    render(<Navigation />)

    // Get all navigation links
    const links = screen.getAllByRole('link')

    // Verify first link can receive focus
    const firstLink = links[0]
    firstLink.focus()
    expect(document.activeElement).toBe(firstLink)

    // Simulate Tab key to move to next link
    fireEvent.keyDown(firstLink, { key: 'Tab' })

    // Links should be keyboard accessible
    links.forEach(link => {
      expect(link).toHaveAttribute('href')
    })
  })
})
