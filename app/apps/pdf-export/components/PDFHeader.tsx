/**
 * PDFHeader Component
 *
 * Renders the header section of branded PDF documents.
 * Displays logo and header text with brand styling.
 */
import React from "react";
import { View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { PDFBrandConfig } from "../lib/types";

interface PDFHeaderProps {
  config: PDFBrandConfig;
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 10,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  logo: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  text: {
    fontSize: 10,
    color: "#6B7280",
  },
});

export function PDFHeader({ config }: PDFHeaderProps) {
  if (!config.headerEnabled) return null;

  return (
    <View style={styles.header} fixed>
      {config.logoUrl && (
        <Image
          style={styles.logo}
          src={config.logoUrl}
        />
      )}
      <Text style={[styles.text, { color: config.primaryColor }]}>
        {config.headerText || "Studio Sen"}
      </Text>
    </View>
  );
}
