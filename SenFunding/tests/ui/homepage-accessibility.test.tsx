/**
 * @fileoverview Accessibility tests for SenFunding homepage
 * Tests keyboard navigation, focus indicators, semantic HTML, heading hierarchy,
 * alt text, color contrast, reduced motion, and ARIA labels
 */

import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Home from '@/app/page'
import Navigation from '@/app/_components/navigation'
import HeroSection from '@/app/_components/hero-section'
import PartnerLogosSection from '@/app/_components/partner-logos-section'
import Footer from '@/app/_components/footer'

describe('Homepage Accessibility Tests', () => {
  /**
   * Test 1: All interactive elements are keyboard navigable (Tab key)
   */
  it('should allow keyboard navigation through all interactive elements', async () => {
    const user = userEvent.setup()
    render(<Home />)

    // Tab through the page
    await user.tab()

    // First element should be skip-to-content link
    const skipLink = screen.getByText('Skip to main content')
    expect(skipLink).toHaveFocus()

    // Continue tabbing through navigation
    await user.tab()
    const logoLink = screen.getByText('SenFunding')
    expect(logoLink).toHaveFocus()

    // Tab through navigation links
    await user.tab()
    expect(document.activeElement).toHaveTextContent(/Für Gründer:innen|Für KMU/)

    // Verify we can tab backwards with Shift+Tab
    await user.tab({ shift: true })
    expect(logoLink).toHaveFocus()
  })

  /**
   * Test 2: Focus indicators are visible (gold outline)
   */
  it('should display visible focus indicators on interactive elements', () => {
    render(<Navigation />)

    const links = screen.getAllByRole('link')
    const buttons = screen.getAllByRole('button')

    // Verify focus indicator classes are present
    links.forEach((link) => {
      expect(link.className).toContain('focus-visible:outline')
      expect(link.className).toContain('focus-visible:outline-accent')
    })

    buttons.forEach((button) => {
      expect(button.className).toContain('focus-visible:outline')
      expect(button.className).toContain('focus-visible:outline-accent')
    })
  })

  /**
   * Test 3: Semantic HTML structure is correct (nav, main, section, footer)
   */
  it('should use correct semantic HTML elements', () => {
    const { container } = render(<Home />)

    // Verify semantic elements exist
    const nav = container.querySelector('nav')
    const main = container.querySelector('main')
    const sections = container.querySelectorAll('section')
    const footer = container.querySelector('footer')

    expect(nav).toBeInTheDocument()
    expect(main).toBeInTheDocument()
    expect(sections.length).toBeGreaterThan(0)
    expect(footer).toBeInTheDocument()

    // Verify main has correct ID for skip link
    expect(main).toHaveAttribute('id', 'main-content')
  })

  /**
   * Test 4: Heading hierarchy is logical (single H1, proper H2-H3 nesting)
   */
  it('should have correct heading hierarchy', () => {
    const { container } = render(<Home />)

    // Get all headings
    const h1s = container.querySelectorAll('h1')
    const h2s = container.querySelectorAll('h2')
    const h3s = container.querySelectorAll('h3')

    // Should have exactly one H1
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('Förderung trifft Flow.')

    // Should have multiple H2s (section headings)
    expect(h2s.length).toBeGreaterThan(0)

    // Should have H3s (feature blocks, process steps)
    expect(h3s.length).toBeGreaterThan(0)

    // Verify H1 appears before H2s in document order
    const allHeadings = Array.from(container.querySelectorAll('h1, h2, h3'))
    const h1Index = allHeadings.findIndex((h) => h.tagName === 'H1')
    const firstH2Index = allHeadings.findIndex((h) => h.tagName === 'H2')

    expect(h1Index).toBeLessThan(firstH2Index)
  })

  /**
   * Test 5: All images have alt text
   */
  it('should have alt text for all images', () => {
    render(<PartnerLogosSection />)

    const images = screen.getAllByRole('img')

    // All images should have alt text
    images.forEach((img) => {
      const altText = img.getAttribute('alt')
      expect(altText).toBeTruthy()
      expect(altText).not.toBe('')
      // Alt text should be descriptive (contain 'logo')
      expect(altText?.toLowerCase()).toContain('logo')
    })
  })

  /**
   * Test 6: Color contrast ratio meets WCAG 2.1 AA (4.5:1 minimum)
   * Note: This is a structural test - actual contrast checked with external tools
   */
  it('should use color classes that meet WCAG AA contrast requirements', () => {
    const { container } = render(<Home />)

    // Verify black text on white background (21:1 ratio - excellent)
    const blackText = container.querySelectorAll('.text-black')
    expect(blackText.length).toBeGreaterThan(0)

    // Verify gray-700 text usage (contrast ratio 4.5:1+)
    const grayText = container.querySelectorAll('.text-gray-700')
    expect(grayText.length).toBeGreaterThan(0)

    // Verify accent color is used appropriately (backgrounds, not small text)
    const accentElements = container.querySelectorAll('.bg-accent')
    expect(accentElements.length).toBeGreaterThan(0)
  })

  /**
   * Test 7: Animations respect prefers-reduced-motion preference
   */
  it('should respect reduced motion preferences', () => {
    // Mock matchMedia to simulate reduced motion preference
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => true,
      }),
    })

    render(<HeroSection />)

    // Component should render without errors when reduced motion is preferred
    expect(screen.getByText('Förderung trifft Flow.')).toBeInTheDocument()

    // Clean up
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => true,
      }),
    })
  })

  /**
   * Test 8: ARIA labels are present for icon-only buttons
   */
  it('should have ARIA labels for icon-only buttons', () => {
    render(<Navigation />)

    // Hamburger menu button
    const hamburgerButton = screen.getByLabelText('Toggle navigation menu')
    expect(hamburgerButton).toBeInTheDocument()
    expect(hamburgerButton).toHaveAttribute('aria-label', 'Toggle navigation menu')
    expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false')
  })

  /**
   * Additional test: Skip-to-content link functionality
   */
  it('should have a functional skip-to-content link', () => {
    render(<Home />)

    const skipLink = screen.getByText('Skip to main content')
    expect(skipLink).toBeInTheDocument()
    expect(skipLink).toHaveAttribute('href', '#main-content')

    // Should be visually hidden by default
    expect(skipLink.className).toContain('sr-only')

    // Should be visible on focus
    expect(skipLink.className).toContain('focus:not-sr-only')
  })
})
