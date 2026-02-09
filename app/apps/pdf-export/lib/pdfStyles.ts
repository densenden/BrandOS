/**
 * PDF Styles
 *
 * Brand-aware styles for PDF document generation.
 * Uses Translation Layer colors and typography.
 */
import { StyleSheet } from "@react-pdf/renderer";
import type { PDFBrandConfig } from "./types";
import { getPrimaryFont } from "./pdfFonts";

/**
 * Create PDF styles based on brand configuration
 */
export function createPDFStyles(config: PDFBrandConfig) {
  const fontFamily = getPrimaryFont();

  return StyleSheet.create({
    // Page layout
    page: {
      fontFamily,
      fontSize: 11,
      paddingTop: config.margins.top,
      paddingRight: config.margins.right,
      paddingBottom: config.margins.bottom,
      paddingLeft: config.margins.left,
      backgroundColor: "#FFFFFF",
    },

    // Content container
    content: {
      flex: 1,
      paddingTop: config.headerEnabled ? 20 : 0,
      paddingBottom: config.footerEnabled ? 20 : 0,
    },

    // Header styles
    header: {
      position: "absolute",
      top: 20,
      left: config.margins.left,
      right: config.margins.right,
      flexDirection: "row",
      alignItems: "center",
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: "#E5E7EB",
    },
    headerLogo: {
      width: 24,
      height: 24,
      marginRight: 8,
    },
    headerText: {
      fontSize: 10,
      color: "#6B7280",
      fontFamily,
    },

    // Footer styles
    footer: {
      position: "absolute",
      bottom: 20,
      left: config.margins.left,
      right: config.margins.right,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: "#E5E7EB",
    },
    footerText: {
      fontSize: 9,
      color: "#9CA3AF",
      fontFamily,
    },
    pageNumber: {
      fontSize: 9,
      color: "#6B7280",
      fontFamily,
    },

    // Typography - Headings
    h1: {
      fontSize: 24,
      fontWeight: "bold",
      color: config.primaryColor,
      marginBottom: 12,
      fontFamily,
    },
    h2: {
      fontSize: 18,
      fontWeight: "bold",
      color: config.primaryColor,
      marginBottom: 10,
      marginTop: 16,
      fontFamily,
    },
    h3: {
      fontSize: 14,
      fontWeight: "bold",
      color: config.secondaryColor,
      marginBottom: 8,
      marginTop: 12,
      fontFamily,
    },
    h4: {
      fontSize: 12,
      fontWeight: "bold",
      color: "#374151",
      marginBottom: 6,
      marginTop: 10,
      fontFamily,
    },

    // Typography - Body
    body: {
      fontSize: 11,
      lineHeight: 1.6,
      color: "#1F2937",
      marginBottom: 8,
      fontFamily,
    },
    bodyBold: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#1F2937",
      fontFamily,
    },
    bodyItalic: {
      fontSize: 11,
      fontStyle: "italic",
      color: "#1F2937",
      fontFamily,
    },

    // Code
    code: {
      fontFamily: "Courier",
      fontSize: 10,
      backgroundColor: "#F3F4F6",
      padding: 2,
      borderRadius: 2,
    },
    codeBlock: {
      fontFamily: "Courier",
      fontSize: 10,
      backgroundColor: "#F3F4F6",
      padding: 12,
      borderRadius: 4,
      marginBottom: 12,
      marginTop: 8,
    },

    // Lists
    listItem: {
      flexDirection: "row",
      marginBottom: 4,
      paddingLeft: 8,
    },
    listBullet: {
      width: 16,
      fontSize: 11,
      color: config.primaryColor,
    },
    listNumber: {
      width: 20,
      fontSize: 11,
      color: config.primaryColor,
      fontFamily,
    },
    listContent: {
      flex: 1,
      fontSize: 11,
      lineHeight: 1.5,
      color: "#1F2937",
      fontFamily,
    },

    // Blockquote
    blockquote: {
      borderLeftWidth: 3,
      borderLeftColor: config.primaryColor,
      paddingLeft: 12,
      marginLeft: 0,
      marginBottom: 12,
      marginTop: 8,
    },
    blockquoteText: {
      fontSize: 11,
      fontStyle: "italic",
      color: "#4B5563",
      lineHeight: 1.6,
      fontFamily,
    },

    // Table
    table: {
      marginBottom: 12,
      marginTop: 8,
    },
    tableRow: {
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: "#E5E7EB",
    },
    tableHeaderRow: {
      flexDirection: "row",
      backgroundColor: "#F9FAFB",
      borderBottomWidth: 2,
      borderBottomColor: config.primaryColor,
    },
    tableCell: {
      flex: 1,
      padding: 8,
      fontSize: 10,
      color: "#1F2937",
      fontFamily,
    },
    tableHeaderCell: {
      flex: 1,
      padding: 8,
      fontSize: 10,
      fontWeight: "bold",
      color: config.primaryColor,
      fontFamily,
    },

    // Horizontal rule
    hr: {
      borderBottomWidth: 1,
      borderBottomColor: "#E5E7EB",
      marginTop: 16,
      marginBottom: 16,
    },

    // Link (styled as text, PDFs have limited link support)
    link: {
      fontSize: 11,
      color: config.primaryColor,
      textDecoration: "underline",
      fontFamily,
    },

    // Image
    image: {
      maxWidth: "100%",
      marginBottom: 12,
      marginTop: 8,
    },

    // Spacer
    spacer: {
      height: 8,
    },
  });
}

/**
 * Default styles using default brand config
 */
export const defaultStyles = createPDFStyles({
  primaryColor: "#6B3E52",
  secondaryColor: "#F97316",
  fontFamily: "Inter",
  logoUrl: "/brand/studio-sen-logo.png",
  pageSize: "A4",
  margins: { top: 60, right: 50, bottom: 60, left: 50 },
  headerEnabled: true,
  footerEnabled: true,
  headerText: "Studio Sen",
});
