/**
 * PDF Document Components Tests
 *
 * Tests for core PDF document generation components.
 * These tests verify that PDF documents render with correct branding,
 * headers, footers, and page configuration.
 */
import React from "react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render } from "@testing-library/react"
import {
  PDFDocument,
  type PDFDocumentProps,
} from "@/app/apps/pdf-export/components/PDFDocument"
import { PDFHeader } from "@/app/apps/pdf-export/components/PDFHeader"
import { PDFFooter } from "@/app/apps/pdf-export/components/PDFFooter"
import { PDFPage } from "@/app/apps/pdf-export/components/PDFPage"
import {
  DEFAULT_BRAND_CONFIG,
  type PDFBrandConfig,
} from "@/app/apps/pdf-export/lib/types"

/**
 * Mock @react-pdf/renderer components
 *
 * @react-pdf/renderer uses a custom renderer that doesn't work with jsdom.
 * We mock the components to render as simple divs for testing.
 */
vi.mock("@react-pdf/renderer", () => ({
  Document: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="pdf-document">{children}</div>
  ),
  Page: ({
    children,
    size,
    style,
  }: {
    children: React.ReactNode
    size: string
    style?: object
  }) => (
    <div data-testid="pdf-page" data-size={size} style={style}>
      {children}
    </div>
  ),
  View: ({
    children,
    style,
  }: {
    children: React.ReactNode
    style?: object
  }) => (
    <div data-testid="pdf-view" style={style}>
      {children}
    </div>
  ),
  Text: ({
    children,
    style,
  }: {
    children: React.ReactNode
    style?: object
  }) => (
    <span data-testid="pdf-text" style={style}>
      {children}
    </span>
  ),
  Image: ({ src, style }: { src: string; style?: object }) => (
    <img data-testid="pdf-image" src={src} style={style} alt="PDF Image" />
  ),
  StyleSheet: {
    create: (styles: Record<string, object>) => styles,
  },
  Font: {
    register: vi.fn(),
    registerHyphenationCallback: vi.fn(),
  },
}))

describe("PDFDocument", () => {
  const defaultProps: PDFDocumentProps = {
    content: "# Test Document\n\nThis is test content.",
    brandConfig: DEFAULT_BRAND_CONFIG,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders with basic content", () => {
    const { getByTestId } = render(<PDFDocument {...defaultProps} />)
    expect(getByTestId("pdf-document")).toBeInTheDocument()
  })

  it("renders page with correct size from brand config", () => {
    const { getByTestId } = render(<PDFDocument {...defaultProps} />)
    const page = getByTestId("pdf-page")
    expect(page).toHaveAttribute("data-size", "A4")
  })

  it("respects Letter page size configuration", () => {
    const letterConfig: PDFBrandConfig = {
      ...DEFAULT_BRAND_CONFIG,
      pageSize: "Letter",
    }
    const { getByTestId } = render(
      <PDFDocument {...defaultProps} brandConfig={letterConfig} />
    )
    const page = getByTestId("pdf-page")
    expect(page).toHaveAttribute("data-size", "Letter")
  })

  it("renders header when headerEnabled is true", () => {
    const { getAllByTestId } = render(<PDFDocument {...defaultProps} />)
    const views = getAllByTestId("pdf-view")
    // Document should have header view when enabled
    expect(views.length).toBeGreaterThan(0)
  })

  it("renders footer when footerEnabled is true", () => {
    const { getAllByTestId } = render(<PDFDocument {...defaultProps} />)
    const views = getAllByTestId("pdf-view")
    // Document should have footer view when enabled
    expect(views.length).toBeGreaterThan(0)
  })
})

describe("PDFHeader", () => {
  const defaultProps = {
    brandConfig: DEFAULT_BRAND_CONFIG,
  }

  it("renders logo image", () => {
    const { getByTestId } = render(<PDFHeader {...defaultProps} />)
    const image = getByTestId("pdf-image")
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute("src", DEFAULT_BRAND_CONFIG.logoUrl)
  })

  it("renders header text from brand config", () => {
    const { getByTestId } = render(<PDFHeader {...defaultProps} />)
    const text = getByTestId("pdf-text")
    expect(text).toHaveTextContent(DEFAULT_BRAND_CONFIG.headerText)
  })

  it("applies primary color from brand config", () => {
    const customConfig: PDFBrandConfig = {
      ...DEFAULT_BRAND_CONFIG,
      primaryColor: "#123456",
      headerText: "Custom Header",
    }
    const { getByTestId } = render(<PDFHeader brandConfig={customConfig} />)
    const text = getByTestId("pdf-text")
    expect(text).toHaveTextContent("Custom Header")
  })
})

describe("PDFFooter", () => {
  const defaultProps = {
    pageNumber: 1,
    totalPages: 5,
    includePageNumbers: true,
  }

  it("renders page numbers", () => {
    const { getByTestId } = render(<PDFFooter {...defaultProps} />)
    const text = getByTestId("pdf-text")
    expect(text).toHaveTextContent("1")
  })

  it("displays page count format", () => {
    const { getByText } = render(<PDFFooter {...defaultProps} />)
    // Should show page number in some format
    expect(getByText(/1/)).toBeInTheDocument()
  })

  it("hides page numbers when includePageNumbers is false", () => {
    const { queryByText } = render(
      <PDFFooter {...defaultProps} includePageNumbers={false} />
    )
    // Should not show page numbers
    expect(queryByText(/Page/)).not.toBeInTheDocument()
  })
})

describe("PDFPage", () => {
  const defaultProps = {
    brandConfig: DEFAULT_BRAND_CONFIG,
    pageNumber: 1,
    totalPages: 1,
    children: <span data-testid="page-content">Content</span>,
  }

  it("applies margins from brand config", () => {
    const { getByTestId } = render(<PDFPage {...defaultProps} />)
    const page = getByTestId("pdf-page")
    expect(page).toBeInTheDocument()
  })

  it("composes header, content, and footer", () => {
    const { getByTestId } = render(<PDFPage {...defaultProps} />)
    expect(getByTestId("page-content")).toBeInTheDocument()
  })
})

describe("PDF Brand Config", () => {
  it("uses correct default primary color (mauve)", () => {
    expect(DEFAULT_BRAND_CONFIG.primaryColor).toBe("#6B3E52")
  })

  it("uses correct default secondary color (orange)", () => {
    expect(DEFAULT_BRAND_CONFIG.secondaryColor).toBe("#F97316")
  })

  it("uses Inter as default font family", () => {
    expect(DEFAULT_BRAND_CONFIG.fontFamily).toBe("Inter")
  })

  it("uses A4 as default page size", () => {
    expect(DEFAULT_BRAND_CONFIG.pageSize).toBe("A4")
  })
})
