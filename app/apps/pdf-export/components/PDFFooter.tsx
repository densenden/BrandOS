/**
 * PDFFooter Component
 *
 * Renders the footer section of branded PDF documents.
 * Displays page numbers and optional metadata.
 */
import React from "react";
import { View, Text, StyleSheet } from "@react-pdf/renderer";
import type { PDFBrandConfig, PDFExportSettings } from "../lib/types";

interface PDFFooterProps {
  config: PDFBrandConfig;
  settings: PDFExportSettings;
  metadata?: {
    documentTitle?: string;
    generatedDate?: string;
  };
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  metadata: {
    fontSize: 9,
    color: "#9CA3AF",
  },
  pageNumber: {
    fontSize: 9,
    color: "#6B7280",
  },
});

export function PDFFooter({ config, settings, metadata }: PDFFooterProps) {
  if (!config.footerEnabled) return null;

  return (
    <View style={styles.footer} fixed>
      <Text style={styles.metadata}>
        {metadata?.documentTitle || "Brand Document"}
        {metadata?.generatedDate && ` • ${metadata.generatedDate}`}
      </Text>
      {settings.includePageNumbers && (
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages}`
          }
        />
      )}
    </View>
  );
}
