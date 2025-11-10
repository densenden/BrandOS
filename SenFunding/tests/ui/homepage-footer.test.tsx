import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer from '@/app/_components/footer'

describe('Footer Component', () => {
  beforeEach(() => {
    // Reset any mocks before each test
    vi.clearAllMocks()
  })

  it('renders footer with 3-column layout on desktop', () => {
    const { container } = render(<Footer />)

    const footer = container.querySelector('footer')
    expect(footer).toBeInTheDocument()

    // Check for grid layout
    const gridContainer = container.querySelector('.grid')
    expect(gridContainer).toHaveClass('md:grid-cols-3')
  })

  it('footer stacks to single column on mobile', () => {
    const { container } = render(<Footer />)

    const gridContainer = container.querySelector('.grid')
    expect(gridContainer).toHaveClass('grid-cols-1')
  })

  it('contact column displays email, phone, and address', () => {
    render(<Footer />)

    // Check for Kontakt heading
    expect(screen.getByText('Kontakt')).toBeInTheDocument()

    // Check for email link
    const emailLink = screen.getByText('dev@sen.studio')
    expect(emailLink).toBeInTheDocument()
    expect(emailLink.closest('a')).toHaveAttribute('href', 'mailto:dev@sen.studio')

    // Check for phone link
    const phoneLink = screen.getByText('+49 (0) 69 123456789')
    expect(phoneLink).toBeInTheDocument()
    expect(phoneLink.closest('a')).toHaveAttribute('href', 'tel:+4969123456789')

    // Check for address
    expect(screen.getByText('Frankfurt am Main, Deutschland')).toBeInTheDocument()
  })

  it('navigation column displays correct links', () => {
    render(<Footer />)

    // Check for Navigation heading
    expect(screen.getByText('Navigation')).toBeInTheDocument()

    // Check for all navigation links
    const impressumLink = screen.getByRole('link', { name: 'Impressum' })
    const datenschutzLink = screen.getByRole('link', { name: 'Datenschutz' })
    const blogLink = screen.getByRole('link', { name: 'Blog' })
    const aboutLink = screen.getByRole('link', { name: 'Über uns' })

    expect(impressumLink).toHaveAttribute('href', '/impressum')
    expect(datenschutzLink).toHaveAttribute('href', '/datenschutz')
    expect(blogLink).toHaveAttribute('href', '/blog')
    expect(aboutLink).toHaveAttribute('href', '/about')
  })

  it('follow column displays LinkedIn and YouTube links with icons', () => {
    render(<Footer />)

    // Check for Follow heading
    expect(screen.getByText('Follow')).toBeInTheDocument()

    // Check for social links (using aria-label)
    const linkedInLink = screen.getByLabelText('LinkedIn')
    const youTubeLink = screen.getByLabelText('YouTube')

    expect(linkedInLink).toBeInTheDocument()
    expect(youTubeLink).toBeInTheDocument()

    // Verify they are links
    expect(linkedInLink.tagName).toBe('A')
    expect(youTubeLink.tagName).toBe('A')
  })

  it('footer links have gold hover state', () => {
    render(<Footer />)

    const impressumLink = screen.getByRole('link', { name: 'Impressum' })
    expect(impressumLink).toHaveClass('hover:text-accent')
  })

  it('copyright line displays correct text', () => {
    const { container } = render(<Footer />)

    // Check for copyright text - text is split by elements, so check container content
    const copyrightSection = container.querySelector('footer p.text-center')
    expect(copyrightSection).toBeInTheDocument()

    // Check that all parts of copyright are present
    expect(screen.getByText(/© 2025 Förderwerk/)).toBeInTheDocument()
    expect(screen.getByText('Studio Sen')).toBeInTheDocument()
    expect(screen.getByText(/Alle Rechte vorbehalten/)).toBeInTheDocument()
  })
})
