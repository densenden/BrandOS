/**
 * PDFPage Component
 *
 * Layout wrapper for PDF pages with header, content, and footer.
 * Handles page margins and multi-page support.
 */
import React from "react";
import { Page, View, StyleSheet } from "@react-pdf/renderer";
import { PDFHeader } from "./PDFHeader";
import { PDFFooter } from "./PDFFooter";
import type { PDFBrandConfig, PDFExportSettings } from "../lib/types";

interface PDFPageProps {
  config: PDFBrandConfig;
  settings: PDFExportSettings;
  children: React.ReactNode;
  metadata?: {
    documentTitle?: string;
    generatedDate?: string;
  };
}

export function PDFPage({ config, settings, children, metadata }: PDFPageProps) {
  const styles = StyleSheet.create({
    page: {
      paddingTop: config.margins.top,
      paddingRight: config.margins.right,
      paddingBottom: config.margins.bottom,
      paddingLeft: config.margins.left,
      backgroundColor: "#FFFFFF",
      fontFamily: "Inter",
      fontSize: 11,
    },
    content: {
      flex: 1,
    },
  });

  return (
    <Page size={config.pageSize} style={styles.page}>
      <PDFHeader config={config} />
      <View style={styles.content}>{children}</View>
      <PDFFooter config={config} settings={settings} metadata={metadata} />
    </Page>
  );
}
