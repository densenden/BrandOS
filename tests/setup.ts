import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock window.matchMedia for responsive tests
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock CSS custom properties
const mockComputedStyle = {
  getPropertyValue: (prop: string) => {
    const cssVars: Record<string, string> = {
      "--primary": "#6B3E52",
      "--secondary": "#0F0520",
      "--accent": "#F97316",
      "--background": "#FEFEFE",
      "--foreground": "#000000",
      "--glass-primary": "rgba(107, 62, 82, 0.1)",
      "--glass-secondary": "rgba(15, 5, 32, 0.1)",
      "--glass-accent": "rgba(249, 115, 22, 0.1)",
      "--glass-border": "rgba(107, 62, 82, 0.2)",
      "--radius": "0.75rem",
      "--duration-instant": "100ms",
      "--duration-fast": "150ms",
      "--duration-normal": "250ms",
      "--duration-slow": "350ms",
      "--duration-slower": "500ms",
      "--ease-standard": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    };
    return cssVars[prop] || "";
  },
};

const originalGetComputedStyle = window.getComputedStyle;
window.getComputedStyle = (element: Element) => {
  const style = originalGetComputedStyle(element);
  return {
    ...style,
    getPropertyValue: (prop: string) => {
      const mockValue = mockComputedStyle.getPropertyValue(prop);
      if (mockValue) return mockValue;
      return style.getPropertyValue(prop);
    },
  } as CSSStyleDeclaration;
};

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
  }),
  usePathname: () => "/home",
  useSearchParams: () => new URLSearchParams(),
}));

// Mock framer-motion to avoid animation timing issues in tests
vi.mock("framer-motion", async () => {
  const actual = await vi.importActual("framer-motion");
  return {
    ...actual,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  };
});
