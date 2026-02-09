/**
 * PDF Export Types
 *
 * TypeScript interfaces for the PDF Export app.
 * These types define the data structures for brand configuration,
 * export sessions, and user settings.
 */

/**
 * Brand configuration for PDF generation.
 * Sources visual rules and template tokens from the Translation Layer.
 */
export interface PDFBrandConfig {
  /**
   * Primary brand color (from visual_rules)
   * @default "#6B3E52" (mauve)
   */
  primaryColor: string;

  /**
   * Secondary/accent brand color (from visual_rules)
   * @default "#F97316" (orange)
   */
  secondaryColor: string;

  /**
   * Font family for text rendering (from visual_rules)
   * @default "Inter"
   */
  fontFamily: string;

  /**
   * URL or path to the Studio Sen logo (from visual_rules)
   */
  logoUrl: string;

  /**
   * Page size for PDF output (from template_tokens)
   */
  pageSize: "A4" | "Letter";

  /**
   * Page margins in points (from template_tokens)
   */
  margins: PDFMargins;

  /**
   * Whether to include header on pages (from template_tokens)
   */
  headerEnabled: boolean;

  /**
   * Whether to include footer on pages (from template_tokens)
   */
  footerEnabled: boolean;

  /**
   * Text to display in the header (from template_tokens)
   */
  headerText: string;
}

/**
 * Page margins for PDF layout.
 * Values are in points (1/72 inch).
 */
export interface PDFMargins {
  /** Top margin in points */
  top: number;
  /** Right margin in points */
  right: number;
  /** Bottom margin in points */
  bottom: number;
  /** Left margin in points */
  left: number;
}

/**
 * Export status for tracking PDF generation progress.
 */
export type PDFExportStatus = "idle" | "processing" | "ready" | "error";

/**
 * PDF export session state.
 * Manages the current export workflow including content,
 * configuration, and generation status.
 */
export interface PDFExportSession {
  /** Unique session identifier */
  id: string;

  /** Raw markdown content to convert */
  content: string;

  /** Original filename or "Untitled" */
  filename: string;

  /** Brand configuration from Translation Layer */
  brandConfig: PDFBrandConfig;

  /** User-configurable export settings */
  settings: PDFExportSettings;

  /** Generated PDF blob for download/preview */
  previewBlob: Blob | null;

  /** Current export status */
  status: PDFExportStatus;

  /** Error message if status is "error" */
  error: string | null;
}

/**
 * User-configurable export settings.
 * These can override default brand configuration values.
 */
export interface PDFExportSettings {
  /** Page size for PDF output */
  pageSize: "A4" | "Letter";

  /** Whether to include header on pages */
  includeHeader: boolean;

  /** Whether to include footer on pages */
  includeFooter: boolean;

  /** Whether to include page numbers in footer */
  includePageNumbers: boolean;

  /** Custom header text */
  headerText: string;
}

/**
 * Default brand configuration values.
 * Used when Translation Layer data is not available.
 */
export const DEFAULT_BRAND_CONFIG: PDFBrandConfig = {
  primaryColor: "#6B3E52",
  secondaryColor: "#F97316",
  fontFamily: "Inter",
  logoUrl: "/brand/studio-sen-logo.png",
  pageSize: "A4",
  margins: { top: 60, right: 50, bottom: 60, left: 50 },
  headerEnabled: true,
  footerEnabled: true,
  headerText: "Studio Sen",
};

/**
 * Default export settings.
 */
export const DEFAULT_EXPORT_SETTINGS: PDFExportSettings = {
  pageSize: "A4",
  includeHeader: true,
  includeFooter: true,
  includePageNumbers: true,
  headerText: "Studio Sen",
};

/**
 * Create initial export session state.
 */
export function createInitialSession(id?: string): PDFExportSession {
  return {
    id: id || crypto.randomUUID(),
    content: "",
    filename: "Untitled",
    brandConfig: { ...DEFAULT_BRAND_CONFIG },
    settings: { ...DEFAULT_EXPORT_SETTINGS },
    previewBlob: null,
    status: "idle",
    error: null,
  };
}
