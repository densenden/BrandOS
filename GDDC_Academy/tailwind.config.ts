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
        // GDDC Brand-Tokens (Light-Theme, kanonisch via packages/ui)
        ink:         "#08162b",
        mute:        "#64748b",
        line:        "#D5DCE5",
        bg:          "#e6e6e6",
        surface:     "#FFFFFF",
        surface2:    "#FFFFFF",
        // Schengen-Gold (Akzent zivil)
        accent:      "#FFC400",
        accentSoft:  "#FFE066",
        accentHover: "#E6B000",
        // GDDC-Blau (Primary)
        primary:     "#1F4FBF",
        primaryHover:"#63C8FF",
        // Status
        success:     "#22c55e",
        warning:     "#B26A00",
        danger:      "#e54d2e",
        // BW-Subskin (über bw-portal.gddc-sh.de Domain)
        bw:          "#1F4FBF",
        bwSoft:      "#E7EEFB",
      },
      fontFamily: {
        sans: ["ABC Schengen Variable", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ABC Schengen Mono Variable", "ui-monospace", "SF Mono", "Menlo", "monospace"],
      },
      borderRadius: {
        sm:      "8px",
        DEFAULT: "12px",
        lg:      "16px",
        xl:      "20px",
        card:    "24px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,.06), 0 2px 8px rgba(0,0,0,.04)",
        soft: "0 8px 32px 0 rgba(8, 22, 43, 0.06)",
      },
      letterSpacing: {
        tighter: "-0.025em",
        tight:   "-0.015em",
      },
    },
  },
  plugins: [],
};

export default config;
