import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // GDDC Brand Tokens (light-mode default)
        ink: "#111318",
        mute: "#5C6370",
        line: "#D9DDE3",
        bg: "#FFFFFF",
        surface: "#F7F8FA",
        surface2: "#EEF0F4",
        // Schengen-Gold (Akzent zivil)
        accent: "#C4A418",
        accentSoft: "#FDF6E3",
        accentHover: "#B19010",
        // Status
        success: "#1F8A47",
        warning: "#B26A00",
        danger: "#B42318",
        // BW-Subskin (nur via /bw-portal Domain aktiv)
        bw: "#1F4FBF",
        bwSoft: "#E7EEFB",
      },
      fontFamily: {
        sans: ["ABC Schengen", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ABC Schengen Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        lg: "16px",
        xl: "20px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,.06), 0 2px 8px rgba(0,0,0,.04)",
      },
    },
  },
  plugins: [],
};

export default config;
