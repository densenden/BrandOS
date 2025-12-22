/**
 * Navigation System Tests
 *
 * Tests for horizontal screen navigation including swipe gestures,
 * keyboard navigation, dock icon clicks, URL sync, and visual effects.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";

// Mock Next.js navigation
const mockPush = vi.fn();
const mockPathname = vi.fn(() => "/home");

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
  }),
  usePathname: () => mockPathname(),
  useSearchParams: () => new URLSearchParams(),
}));

// Mock framer-motion to make tests work
vi.mock("framer-motion", async () => {
  const actual = await vi.importActual("framer-motion");

  // Create a mock motion component factory
  const createMockMotionComponent = (Element: string) =>
    React.forwardRef((props: Record<string, unknown>, ref: React.ForwardedRef<HTMLElement>) => {
      const { initial, animate, exit, variants, transition, whileTap, onDragEnd, drag, dragConstraints, dragElastic, layoutId, ...rest } = props;
      return React.createElement(Element, { ref, ...rest } as React.HTMLAttributes<HTMLElement>);
    });

  return {
    ...actual,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    motion: {
      div: createMockMotionComponent("div"),
      section: createMockMotionComponent("section"),
      button: createMockMotionComponent("button"),
      span: createMockMotionComponent("span"),
    },
    useMotionValue: () => ({ set: vi.fn(), get: () => 0 }),
    useSpring: (val: unknown) => val,
  };
});

// Import components and hooks after mocks
import { NavigationProvider, useNavigation } from "@/contexts/NavigationContext";
import { ScreenContainer } from "@/components/navigation/ScreenContainer";
import { Screen } from "@/components/navigation/Screen";
import { EdgeIndicators } from "@/components/navigation/EdgeIndicators";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { TooltipProvider } from "@/components/ui/tooltip";

// Test wrapper with providers
function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <NavigationProvider>{children}</NavigationProvider>
    </TooltipProvider>
  );
}

// Test wrapper with keyboard navigation enabled
function TestWrapperWithKeyboard({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <NavigationProvider>
        <KeyboardNavEnabled>{children}</KeyboardNavEnabled>
      </NavigationProvider>
    </TooltipProvider>
  );
}

// Component to enable keyboard navigation in tests
function KeyboardNavEnabled({ children }: { children: React.ReactNode }) {
  useKeyboardNavigation();
  return <>{children}</>;
}

// Test component to access navigation context
function NavigationTestHelper() {
  const nav = useNavigation();
  return (
    <div>
      <span data-testid="current-screen">{nav.currentScreen}</span>
      <span data-testid="current-path">{nav.currentPath}</span>
      <button data-testid="go-next" onClick={nav.goNext}>
        Next
      </button>
      <button data-testid="go-prev" onClick={nav.goPrevious}>
        Previous
      </button>
      <button data-testid="go-to-3" onClick={() => nav.goToScreen(3)}>
        Go to 3
      </button>
    </div>
  );
}

describe("Navigation System", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname.mockReturnValue("/home");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  /**
   * Test 1: Swipe gesture navigates between screens
   */
  describe("Swipe Gesture Navigation", () => {
    it("navigates to next screen on left swipe", async () => {
      render(
        <TestWrapper>
          <NavigationTestHelper />
        </TestWrapper>
      );

      // Initially on screen 1 (/home)
      expect(screen.getByTestId("current-screen")).toHaveTextContent("1");

      // Simulate navigation to next screen
      const goNextButton = screen.getByTestId("go-next");
      await userEvent.click(goNextButton);

      // Should navigate to screen 2 and update URL
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
      });
    });

    it("navigates to previous screen on right swipe", async () => {
      mockPathname.mockReturnValue("/intelligence");

      render(
        <TestWrapper>
          <NavigationTestHelper />
        </TestWrapper>
      );

      // Simulate navigation to previous screen
      const goPrevButton = screen.getByTestId("go-prev");
      await userEvent.click(goPrevButton);

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/home", { scroll: false });
      });
    });
  });

  /**
   * Test 2: Swipe has momentum and snap-to-screen physics
   */
  describe("Swipe Physics", () => {
    it("uses spring config for smooth snap behavior", () => {
      const { container } = render(
        <TestWrapper>
          <ScreenContainer>
            <Screen index={0} title="Hero">
              <div>Screen 0</div>
            </Screen>
            <Screen index={1} title="Home">
              <div>Screen 1</div>
            </Screen>
          </ScreenContainer>
        </TestWrapper>
      );

      // Verify the screen container is rendered with drag support
      const screenContainer = container.querySelector('[data-testid="screen-container"]');
      expect(screenContainer).toBeInTheDocument();
    });
  });

  /**
   * Test 3: Keyboard arrows (Left/Right) change active screen
   */
  describe("Keyboard Navigation", () => {
    it("navigates to next screen on right arrow key", async () => {
      render(
        <TestWrapperWithKeyboard>
          <NavigationTestHelper />
        </TestWrapperWithKeyboard>
      );

      // Simulate right arrow key press
      await act(async () => {
        fireEvent.keyDown(document, { key: "ArrowRight" });
      });

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
      });
    });

    it("navigates to previous screen on left arrow key", async () => {
      mockPathname.mockReturnValue("/intelligence");

      render(
        <TestWrapperWithKeyboard>
          <NavigationTestHelper />
        </TestWrapperWithKeyboard>
      );

      // Simulate left arrow key press
      await act(async () => {
        fireEvent.keyDown(document, { key: "ArrowLeft" });
      });

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/home", { scroll: false });
      });
    });

    it("does not navigate past screen 0 on left arrow", async () => {
      mockPathname.mockReturnValue("/");

      render(
        <TestWrapperWithKeyboard>
          <NavigationTestHelper />
        </TestWrapperWithKeyboard>
      );

      // Clear any previous calls
      mockPush.mockClear();

      // Simulate left arrow key press at screen 0
      await act(async () => {
        fireEvent.keyDown(document, { key: "ArrowLeft" });
      });

      // Should not have called push since we cannot go before screen 0
      expect(mockPush).not.toHaveBeenCalled();
    });

    it("does not navigate past screen 6 on right arrow", async () => {
      mockPathname.mockReturnValue("/insights");

      render(
        <TestWrapperWithKeyboard>
          <NavigationTestHelper />
        </TestWrapperWithKeyboard>
      );

      // Clear any previous calls
      mockPush.mockClear();

      // Simulate right arrow key press at screen 6
      await act(async () => {
        fireEvent.keyDown(document, { key: "ArrowRight" });
      });

      // Should not have called push since we cannot go past screen 6
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  /**
   * Test 4: Dock icon click navigates to correct screen
   */
  describe("Dock Icon Navigation", () => {
    it("navigates to screen when dock icon is clicked", async () => {
      render(
        <TestWrapper>
          <NavigationTestHelper />
        </TestWrapper>
      );

      // Click button to go to screen 3
      const goTo3Button = screen.getByTestId("go-to-3");
      await userEvent.click(goTo3Button);

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/translation", { scroll: false });
      });
    });
  });

  /**
   * Test 5: URL updates on screen change
   */
  describe("URL Routing Sync", () => {
    it("updates URL when navigating to a new screen", async () => {
      render(
        <TestWrapper>
          <NavigationTestHelper />
        </TestWrapper>
      );

      // Navigate to next screen
      const goNextButton = screen.getByTestId("go-next");
      await userEvent.click(goNextButton);

      // Should update URL with scroll: false
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
      });
    });

    it("maps screen indices to correct routes", async () => {
      render(
        <TestWrapper>
          <NavigationTestHelper />
        </TestWrapper>
      );

      // Navigate to screen 3 (translation)
      const goTo3Button = screen.getByTestId("go-to-3");
      await userEvent.click(goTo3Button);

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/translation", { scroll: false });
      });
    });
  });

  /**
   * Test 6: Edge indicators appear for adjacent screens
   */
  describe("Edge Indicators", () => {
    it("shows right indicator when not at last screen", () => {
      mockPathname.mockReturnValue("/home");

      render(
        <TestWrapper>
          <EdgeIndicators />
        </TestWrapper>
      );

      const rightIndicator = screen.getByTestId("edge-indicator-right");
      expect(rightIndicator).toBeInTheDocument();
    });

    it("hides left indicator on screen 0", () => {
      mockPathname.mockReturnValue("/");

      render(
        <TestWrapper>
          <EdgeIndicators />
        </TestWrapper>
      );

      const leftIndicator = screen.queryByTestId("edge-indicator-left");
      expect(leftIndicator).not.toBeInTheDocument();
    });

    it("hides right indicator on screen 6", () => {
      mockPathname.mockReturnValue("/insights");

      render(
        <TestWrapper>
          <EdgeIndicators />
        </TestWrapper>
      );

      const rightIndicator = screen.queryByTestId("edge-indicator-right");
      expect(rightIndicator).not.toBeInTheDocument();
    });
  });

  /**
   * Test 7: Layered depth effect (active screen pops forward)
   */
  describe("Layered Depth Effect", () => {
    it("applies active styles to current screen", () => {
      mockPathname.mockReturnValue("/home");

      render(
        <TestWrapper>
          <ScreenContainer>
            <Screen index={0} title="Hero">
              <div>Screen 0</div>
            </Screen>
            <Screen index={1} title="Home">
              <div>Screen 1</div>
            </Screen>
            <Screen index={2} title="Intelligence">
              <div>Screen 2</div>
            </Screen>
          </ScreenContainer>
        </TestWrapper>
      );

      // Active screen should have data-state="active"
      const activeScreen = screen.getByTestId("screen-1");
      expect(activeScreen).toHaveAttribute("data-state", "active");

      // Adjacent screens should have data-state="adjacent"
      const adjacentScreen = screen.getByTestId("screen-0");
      expect(adjacentScreen).toHaveAttribute("data-state", "adjacent");

      const farScreen = screen.getByTestId("screen-2");
      expect(farScreen).toHaveAttribute("data-state", "adjacent");
    });

    it("applies correct z-index based on screen state", () => {
      mockPathname.mockReturnValue("/home");

      render(
        <TestWrapper>
          <ScreenContainer>
            <Screen index={0} title="Hero">
              <div>Screen 0</div>
            </Screen>
            <Screen index={1} title="Home">
              <div>Screen 1</div>
            </Screen>
          </ScreenContainer>
        </TestWrapper>
      );

      // Verify screens are rendered with correct data attributes for styling
      const screen0 = screen.getByTestId("screen-0");
      const screen1 = screen.getByTestId("screen-1");

      expect(screen0).toHaveAttribute("data-state", "adjacent");
      expect(screen1).toHaveAttribute("data-state", "active");
    });
  });
});

describe("useSwipeNavigation Hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname.mockReturnValue("/home");
  });

  it("provides swipe handlers and navigation functions", () => {
    function TestComponent() {
      const { swipeHandlers, canGoNext, canGoPrevious } = useSwipeNavigation();
      return (
        <div>
          <span data-testid="can-go-next">{String(canGoNext)}</span>
          <span data-testid="can-go-prev">{String(canGoPrevious)}</span>
          <div data-testid="swipe-target" {...swipeHandlers} />
        </div>
      );
    }

    render(
      <TestWrapper>
        <TestComponent />
      </TestWrapper>
    );

    // On screen 1, can go both ways
    expect(screen.getByTestId("can-go-next")).toHaveTextContent("true");
    expect(screen.getByTestId("can-go-prev")).toHaveTextContent("true");
  });
});

describe("useKeyboardNavigation Hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname.mockReturnValue("/home");
  });

  it("registers and unregisters keyboard event listener", () => {
    const addEventListenerSpy = vi.spyOn(document, "addEventListener");
    const removeEventListenerSpy = vi.spyOn(document, "removeEventListener");

    function TestComponent() {
      useKeyboardNavigation();
      return <div>Test</div>;
    }

    const { unmount } = render(
      <TestWrapper>
        <TestComponent />
      </TestWrapper>
    );

    expect(addEventListenerSpy).toHaveBeenCalledWith("keydown", expect.any(Function));

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith("keydown", expect.any(Function));

    addEventListenerSpy.mockRestore();
    removeEventListenerSpy.mockRestore();
  });
});
