import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // Tech-Zen Brutalism Color System
      colors: {
        // Dark Mode (Primary)
        'base-dark': '#0E0E0E',
        'surface': {
          DEFAULT: '#141414',
          hover: '#222222',
          light: '#FAFAFA',
        },
        'line': {
          DEFAULT: '#2A2A2A',
          light: '#E0E0E0',
        },
        'text': {
          primary: '#F5F5F5',
          secondary: '#BFBFBF',
          muted: '#888888',
          dark: '#0E0E0E',
          gray: '#666666',
        },
        'accent': {
          DEFAULT: '#D7A94B',
          dark: '#C29840',
        },
      },

      // Typography System
      fontFamily: {
        display: ['var(--font-major-mono)', 'monospace'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-major-mono)', 'monospace'],
      },

      // Massive Typography Scale
      fontSize: {
        'hero': ['7.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],      // 120px
        'display': ['5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],     // 80px
        'section': ['3rem', { lineHeight: '1.3', letterSpacing: '0' }],           // 48px
        'xl': ['2rem', { lineHeight: '1.4' }],                                     // 32px
        'lg': ['1.375rem', { lineHeight: '1.6' }],                                 // 22px
        'base': ['1.125rem', { lineHeight: '1.6' }],                               // 18px
        'sm': ['0.875rem', { lineHeight: '1.5' }],                                 // 14px
      },

      // Letter Spacing
      letterSpacing: {
        wide: '0.15em',
        normal: '0',
        tight: '-0.01em',
        tighter: '-0.02em',
      },

      // Extended Spacing Scale (8px base unit)
      spacing: {
        '18': '4.5rem',   // 72px
        '20': '5rem',     // 80px
        '24': '6rem',     // 96px
        '28': '7rem',     // 112px
        '32': '8rem',     // 128px
        '40': '10rem',    // 160px
        '48': '12rem',    // 192px
        '56': '14rem',    // 224px
        '64': '16rem',    // 256px
      },

      // Max Width
      maxWidth: {
        '8xl': '1440px',
      },
    },
  },
  plugins: [],
}

export default config
