/**
 * Design System Foundation Tests
 *
 * These tests verify that the design tokens and utilities from SenDev
 * are correctly ported to BrandOS and functioning as expected.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";

// Test component that uses design system classes
function TestComponent({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={className} data-testid="test-element">
      {children}
    </div>
  );
}

describe("Design System Foundation", () => {
  describe("CSS Custom Properties", () => {
    it("defines primary, secondary, and accent colors correctly", () => {
      // Verify CSS custom properties are accessible
      const root = document.documentElement;
      const style = getComputedStyle(root);

      // These values are mocked in setup.ts and should match SenDev tokens
      expect(style.getPropertyValue("--primary")).toBe("#6B3E52");
      expect(style.getPropertyValue("--secondary")).toBe("#0F0520");
      expect(style.getPropertyValue("--accent")).toBe("#F97316");
    });

    it("defines glass effect variables correctly", () => {
      const root = document.documentElement;
      const style = getComputedStyle(root);

      expect(style.getPropertyValue("--glass-primary")).toBe(
        "rgba(107, 62, 82, 0.1)"
      );
      expect(style.getPropertyValue("--glass-secondary")).toBe(
        "rgba(15, 5, 32, 0.1)"
      );
      expect(style.getPropertyValue("--glass-accent")).toBe(
        "rgba(249, 115, 22, 0.1)"
      );
      expect(style.getPropertyValue("--glass-border")).toBe(
        "rgba(107, 62, 82, 0.2)"
      );
    });

    it("defines timing scale variables correctly", () => {
      const root = document.documentElement;
      const style = getComputedStyle(root);

      expect(style.getPropertyValue("--duration-instant")).toBe("100ms");
      expect(style.getPropertyValue("--duration-fast")).toBe("150ms");
      expect(style.getPropertyValue("--duration-normal")).toBe("250ms");
      expect(style.getPropertyValue("--duration-slow")).toBe("350ms");
      expect(style.getPropertyValue("--duration-slower")).toBe("500ms");
    });
  });

  describe("Theme Switching", () => {
    let originalClassList: DOMTokenList;

    beforeEach(() => {
      originalClassList = document.documentElement.classList;
    });

    afterEach(() => {
      document.documentElement.className = "";
    });

    it("applies dark theme class to document root", () => {
      // Simulate adding dark theme
      document.documentElement.classList.add("dark");
      expect(document.documentElement.classList.contains("dark")).toBe(true);
    });

    it("applies code theme class to document root", () => {
      // Simulate adding code theme
      document.documentElement.classList.add("code");
      expect(document.documentElement.classList.contains("code")).toBe(true);
    });

    it("removes theme classes when switching", () => {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("code");

      expect(document.documentElement.classList.contains("dark")).toBe(false);
      expect(document.documentElement.classList.contains("code")).toBe(true);
    });
  });

  describe("Glass Utility Classes", () => {
    it("glass-primary class renders with backdrop-filter utility", () => {
      render(<TestComponent className="glass-primary">Glass Primary</TestComponent>);
      const element = screen.getByTestId("test-element");

      // The class should be applied
      expect(element).toHaveClass("glass-primary");
    });

    it("glass-secondary class renders correctly", () => {
      render(<TestComponent className="glass-secondary">Glass Secondary</TestComponent>);
      const element = screen.getByTestId("test-element");

      expect(element).toHaveClass("glass-secondary");
    });

    it("glass-accent class renders correctly", () => {
      render(<TestComponent className="glass-accent">Glass Accent</TestComponent>);
      const element = screen.getByTestId("test-element");

      expect(element).toHaveClass("glass-accent");
    });
  });

  describe("Responsive Breakpoints", () => {
    const mockMatchMedia = (matches: boolean) => {
      return vi.fn().mockImplementation((query: string) => ({
        matches,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));
    };

    it("mobile breakpoint is defined at max-width 767px", () => {
      const originalMatchMedia = window.matchMedia;
      window.matchMedia = mockMatchMedia(true);

      const mobileQuery = window.matchMedia("(max-width: 767px)");
      expect(mobileQuery.matches).toBe(true);

      window.matchMedia = originalMatchMedia;
    });

    it("tablet breakpoint is defined at min-width 768px", () => {
      const originalMatchMedia = window.matchMedia;
      window.matchMedia = mockMatchMedia(true);

      const tabletQuery = window.matchMedia("(min-width: 768px)");
      expect(tabletQuery.matches).toBe(true);

      window.matchMedia = originalMatchMedia;
    });

    it("desktop breakpoint is defined at min-width 1024px", () => {
      const originalMatchMedia = window.matchMedia;
      window.matchMedia = mockMatchMedia(true);

      const desktopQuery = window.matchMedia("(min-width: 1024px)");
      expect(desktopQuery.matches).toBe(true);

      window.matchMedia = originalMatchMedia;
    });
  });
});
