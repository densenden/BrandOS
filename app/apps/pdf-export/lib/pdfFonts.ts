/**
 * PDF Font Registration
 *
 * Registers Inter font family with @react-pdf/renderer.
 * Uses Google Fonts CDN for reliable font loading.
 */
import { Font } from "@react-pdf/renderer";

// Google Fonts CDN URLs for Inter
const INTER_REGULAR = "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2";
const INTER_BOLD = "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiJ-Ek-_EeA.woff2";
const INTER_ITALIC = "https://fonts.gstatic.com/s/inter/v13/UcCM3FwrK3iLTcvneQg7Ca725JhhKnNqk4j1ebLhAm8SrXTc2dphjZ-Ek-_0ew.woff2";

let fontsRegistered = false;

/**
 * Register Inter font family with react-pdf
 * Call this before rendering any PDF documents
 */
export function registerFonts(): void {
  if (fontsRegistered) return;

  try {
    Font.register({
      family: "Inter",
      fonts: [
        { src: INTER_REGULAR, fontWeight: "normal" },
        { src: INTER_BOLD, fontWeight: "bold" },
        { src: INTER_ITALIC, fontStyle: "italic" },
      ],
    });

    // Also register a fallback sans-serif
    Font.register({
      family: "Helvetica",
      src: "https://fonts.gstatic.com/s/helveticaneue/v1/1Ptsg8zYS_SKggPNyC0ISg.woff2",
    });

    fontsRegistered = true;
  } catch (error) {
    console.warn("Failed to register PDF fonts:", error);
    // Fonts will fall back to Helvetica
  }
}

/**
 * Check if fonts are registered
 */
export function areFontsRegistered(): boolean {
  return fontsRegistered;
}

/**
 * Get the primary font family name
 */
export function getPrimaryFont(): string {
  return fontsRegistered ? "Inter" : "Helvetica";
}
