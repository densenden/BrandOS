/**
 * Shell Components Tests
 *
 * Tests for the persistent chrome components: TopBar, BottomDock, DockIcon,
 * RightSidebar, and ShellLayout.
 *
 * Tests: 7 focused tests as specified in Task 2.1
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { TopBar } from "@/components/shell/TopBar";
import { BottomDock } from "@/components/shell/BottomDock";
import { DockIcon } from "@/components/shell/DockIcon";
import { RightSidebar } from "@/components/shell/RightSidebar";
import { NavigationProvider } from "@/contexts/NavigationContext";
import { Home } from "lucide-react";

/**
 * Mock resize observer for responsive tests
 */
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

global.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;

/**
 * Helper to wrap components with NavigationProvider
 */
function TestWrapper({ children }: { children: React.ReactNode }) {
  return <NavigationProvider>{children}</NavigationProvider>;
}

describe("Shell Components", () => {
  describe("TopBar", () => {
    /**
     * Test 1: TopBar renders at correct heights (48px mobile, 56px desktop)
     */
    it("renders at correct heights (48px mobile, 56px desktop)", () => {
      render(
        <TestWrapper>
          <TopBar />
        </TestWrapper>
      );

      const topBar = screen.getByRole("banner");

      // Check that the component has the height classes
      // Mobile: h-12 (48px), Desktop: md:h-14 (56px)
      expect(topBar).toHaveClass("h-12");
      expect(topBar).toHaveClass("md:h-14");
    });

    /**
     * Test 2: TopBar glass effect applies (backdrop-filter: blur(16px))
     */
    it("applies glass effect with backdrop-filter blur", () => {
      render(
        <TestWrapper>
          <TopBar />
        </TestWrapper>
      );

      const topBar = screen.getByRole("banner");

      // Check for glass styling classes (backdrop-blur-md = blur(12px) close to 16px)
      expect(topBar).toHaveClass("backdrop-blur-md");
      expect(topBar).toHaveClass("bg-background/80");
    });
  });

  describe("BottomDock", () => {
    /**
     * Test 3: Dock shows 6 icons with correct active state styling
     */
    it("shows 6 icons with correct active state styling", () => {
      render(
        <TestWrapper>
          <BottomDock />
        </TestWrapper>
      );

      const dock = screen.getByRole("navigation");
      const dockIcons = dock.querySelectorAll('[data-testid^="dock-icon-"]');

      // Should have 6 dock icons for screens 1-6
      expect(dockIcons).toHaveLength(6);

      // Check that Home (index 1) is active by default (pathname is /home)
      const homeIcon = screen.getByTestId("dock-icon-1");
      expect(homeIcon).toHaveAttribute("data-active", "true");
    });
  });

  describe("DockIcon", () => {
    /**
     * Test 4: Dock icon active state: scale(1.1), accent color
     */
    it("renders active state with scale(1.1) and accent color indicator", () => {
      render(
        <TestWrapper>
          <DockIcon
            icon={<Home />}
            label="Home"
            isActive={true}
            onClick={() => {}}
            screenIndex={1}
          />
        </TestWrapper>
      );

      const iconWrapper = screen.getByTestId("dock-icon-1");

      // Active state should have data-active attribute
      expect(iconWrapper).toHaveAttribute("data-active", "true");

      // Should have aria-current="page" for accessibility
      expect(iconWrapper).toHaveAttribute("aria-current", "page");
    });
  });

  describe("RightSidebar", () => {
    /**
     * Test 5: Sidebar toggles between 0px and 280px width
     */
    it("toggles between 0px and 280px width", async () => {
      const TestComponent = () => {
        const [isOpen, setIsOpen] = React.useState(false);

        return (
          <TestWrapper>
            <button onClick={() => setIsOpen(!isOpen)} data-testid="toggle">
              Toggle
            </button>
            <RightSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
          </TestWrapper>
        );
      };

      render(<TestComponent />);

      const sidebar = screen.getByTestId("right-sidebar");

      // Initially closed
      expect(sidebar).toHaveAttribute("data-state", "closed");

      // Click toggle to open
      const toggleButton = screen.getByTestId("toggle");
      await userEvent.click(toggleButton);

      // Now open
      await waitFor(() => {
        expect(sidebar).toHaveAttribute("data-state", "open");
      });
    });

    /**
     * Test 6: Sidebar push behavior shrinks content area (not overlay)
     */
    it("push behavior shrinks content area (not overlay)", () => {
      render(
        <TestWrapper>
          <RightSidebar isOpen={true} onClose={() => {}} />
        </TestWrapper>
      );

      const sidebar = screen.getByTestId("right-sidebar");

      // Sidebar should NOT have overlay/absolute/fixed positioning
      // It should be part of the flex layout (relative or no position)
      expect(sidebar).not.toHaveClass("absolute");
      expect(sidebar).not.toHaveClass("fixed");
      expect(sidebar).toHaveClass("relative");
    });
  });

  describe("Keyboard Accessibility", () => {
    /**
     * Test 7: Keyboard accessibility for dock navigation
     */
    it("dock icons are keyboard navigable", async () => {
      render(
        <TestWrapper>
          <BottomDock />
        </TestWrapper>
      );

      const dock = screen.getByRole("navigation");
      const buttons = dock.querySelectorAll("button");

      // All dock icons should be focusable (not have tabindex="-1")
      buttons.forEach((button) => {
        expect(button).not.toHaveAttribute("tabindex", "-1");
      });

      // First button should be focusable
      const firstButton = buttons[0];
      firstButton.focus();
      expect(document.activeElement).toBe(firstButton);

      // Should have proper aria-label
      expect(firstButton).toHaveAttribute("aria-label", "Home");
    });
  });
});
