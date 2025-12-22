/**
 * Integration Tests for Critical User Workflows
 *
 * These tests cover end-to-end user journeys and integration points
 * for the OS Shell + Screen Layouts feature.
 *
 * Tests: 10 strategic tests to fill coverage gaps
 */
import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock Next.js navigation
const mockPush = vi.fn();
const mockPathname = vi.fn(() => "/");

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

// Mock framer-motion - include all element types used in components
vi.mock("framer-motion", async () => {
  const actual = await vi.importActual("framer-motion");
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
      h1: createMockMotionComponent("h1"),
      p: createMockMotionComponent("p"),
      main: createMockMotionComponent("main"),
    },
    useMotionValue: () => ({ set: vi.fn(), get: () => 0 }),
    useSpring: (val: unknown) => val,
  };
});

// Import after mocks
import { NavigationProvider, useNavigation } from "@/contexts/NavigationContext";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { useModal } from "@/hooks/useModal";
import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * Test wrapper with all providers
 */
function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <NavigationProvider>{children}</NavigationProvider>
    </TooltipProvider>
  );
}

/**
 * Component to test keyboard navigation with modal integration
 */
function KeyboardModalIntegration() {
  const nav = useNavigation();
  const modal = useModal();
  useKeyboardNavigation({ isModalOpen: modal.isOpen });

  return (
    <div>
      <span data-testid="current-screen">{nav.currentScreen}</span>
      <button data-testid="open-modal" onClick={modal.open}>
        Open Modal
      </button>
      <button data-testid="close-modal" onClick={modal.close}>
        Close Modal
      </button>
      <span data-testid="modal-state">{modal.isOpen ? "open" : "closed"}</span>
    </div>
  );
}

/**
 * Component to test navigation state with context
 * Computes canGoPrevious and canGoNext based on currentScreen
 */
function NavigationStateHelper() {
  const nav = useNavigation();

  // Compute navigation boundaries
  const canGoPrevious = nav.currentScreen > 0;
  const canGoNext = nav.currentScreen < 6;

  return (
    <div>
      <span data-testid="current-screen">{nav.currentScreen}</span>
      <span data-testid="current-title">{nav.currentTitle}</span>
      <span data-testid="can-go-prev">{String(canGoPrevious)}</span>
      <span data-testid="can-go-next">{String(canGoNext)}</span>
      <button data-testid="go-home" onClick={() => nav.goToScreen(1)}>
        Go Home
      </button>
      <button data-testid="go-intelligence" onClick={() => nav.goToScreen(2)}>
        Go Intelligence
      </button>
      <button data-testid="go-next" onClick={nav.goNext}>
        Go Next
      </button>
      <button data-testid="go-prev" onClick={nav.goPrevious}>
        Go Prev
      </button>
    </div>
  );
}

describe("Critical User Workflow: Full Navigation Journey", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname.mockReturnValue("/");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  /**
   * Test 1: Full navigation flow from Hero to Home to Intelligence
   */
  it("navigates from Hero (/) through Home (/home) to Intelligence (/intelligence)", async () => {
    render(
      <TestWrapper>
        <NavigationStateHelper />
      </TestWrapper>
    );

    // Start at Hero (screen 0)
    expect(screen.getByTestId("current-screen")).toHaveTextContent("0");
    expect(screen.getByTestId("can-go-prev")).toHaveTextContent("false");
    expect(screen.getByTestId("can-go-next")).toHaveTextContent("true");

    // Navigate to Home (screen 1)
    const goHomeButton = screen.getByTestId("go-home");
    await userEvent.click(goHomeButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/home", { scroll: false });
    });

    // Simulate URL change
    mockPathname.mockReturnValue("/home");

    // Navigate to Intelligence (screen 2)
    const goIntelligenceButton = screen.getByTestId("go-intelligence");
    await userEvent.click(goIntelligenceButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
    });
  });

  /**
   * Test 2: Sequential navigation through multiple screens
   * Tests that goNext is called with correct routes for each transition
   */
  it("goNext triggers correct route transitions", async () => {
    mockPathname.mockReturnValue("/");

    render(
      <TestWrapper>
        <NavigationStateHelper />
      </TestWrapper>
    );

    // Start at Hero
    expect(screen.getByTestId("current-screen")).toHaveTextContent("0");

    // Navigate from screen 0 to screen 1
    const goNextButton = screen.getByTestId("go-next");
    await userEvent.click(goNextButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/home", { scroll: false });
    });

    // The context syncs with URL, so after navigating we'd be at the new route
    // This verifies the navigation function is called correctly
  });
});

describe("Critical User Workflow: Keyboard Navigation with Modal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname.mockReturnValue("/home");
  });

  /**
   * Test 3: Keyboard navigation is disabled when modal is open
   */
  it("disables keyboard navigation when modal is open", async () => {
    render(
      <TestWrapper>
        <KeyboardModalIntegration />
      </TestWrapper>
    );

    // Verify modal is closed
    expect(screen.getByTestId("modal-state")).toHaveTextContent("closed");

    // Navigate with keyboard (should work)
    mockPush.mockClear();
    await act(async () => {
      fireEvent.keyDown(document, { key: "ArrowRight" });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
    });

    // Open modal
    const openModalButton = screen.getByTestId("open-modal");
    await userEvent.click(openModalButton);
    expect(screen.getByTestId("modal-state")).toHaveTextContent("open");

    // Try keyboard navigation (should be disabled)
    mockPush.mockClear();
    await act(async () => {
      fireEvent.keyDown(document, { key: "ArrowRight" });
    });

    // Navigation should NOT have been triggered
    expect(mockPush).not.toHaveBeenCalled();

    // Close modal
    const closeModalButton = screen.getByTestId("close-modal");
    await userEvent.click(closeModalButton);
    expect(screen.getByTestId("modal-state")).toHaveTextContent("closed");

    // Keyboard navigation should work again
    mockPathname.mockReturnValue("/home");
    await act(async () => {
      fireEvent.keyDown(document, { key: "ArrowRight" });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
    });
  });
});

describe("Critical User Workflow: Navigation State Consistency", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  /**
   * Test 4: goToScreen produces correct route navigation
   */
  it("goToScreen navigates to correct routes", async () => {
    mockPathname.mockReturnValue("/home");

    render(
      <TestWrapper>
        <NavigationStateHelper />
      </TestWrapper>
    );

    // Test goToScreen(2) -> /intelligence
    const goIntelligenceButton = screen.getByTestId("go-intelligence");
    await userEvent.click(goIntelligenceButton);

    expect(mockPush).toHaveBeenCalledWith("/intelligence", { scroll: false });
  });

  /**
   * Test 5: Navigation boundary checks are enforced at screen 0
   */
  it("enforces navigation boundaries at screen 0", async () => {
    mockPathname.mockReturnValue("/");

    render(
      <TestWrapper>
        <NavigationStateHelper />
      </TestWrapper>
    );

    expect(screen.getByTestId("can-go-prev")).toHaveTextContent("false");
    expect(screen.getByTestId("can-go-next")).toHaveTextContent("true");

    // Try to go previous at screen 0 (should not navigate)
    mockPush.mockClear();
    const goPrevButton = screen.getByTestId("go-prev");
    await userEvent.click(goPrevButton);

    // Should NOT have called push since we can't go before screen 0
    expect(mockPush).not.toHaveBeenCalled();
  });

  /**
   * Test 6: Navigation boundary checks are enforced at screen 6
   */
  it("enforces navigation boundaries at screen 6", async () => {
    mockPathname.mockReturnValue("/insights");

    render(
      <TestWrapper>
        <NavigationStateHelper />
      </TestWrapper>
    );

    expect(screen.getByTestId("can-go-next")).toHaveTextContent("false");
    expect(screen.getByTestId("can-go-prev")).toHaveTextContent("true");

    // Try to go next at screen 6 (should not navigate)
    mockPush.mockClear();
    const goNextButton = screen.getByTestId("go-next");
    await userEvent.click(goNextButton);

    // Should NOT have called push since we can't go past screen 6
    expect(mockPush).not.toHaveBeenCalled();
  });
});

describe("Critical User Workflow: Screen Initialization from URL", () => {
  /**
   * Test 7: Screen index correctly initializes from URL path
   */
  it("initializes correct screen index from URL path", () => {
    const routeToScreen: Record<string, number> = {
      "/": 0,
      "/home": 1,
      "/intelligence": 2,
      "/translation": 3,
      "/apps": 4,
      "/governance": 5,
      "/insights": 6,
    };

    for (const [path, expectedScreen] of Object.entries(routeToScreen)) {
      mockPathname.mockReturnValue(path);

      const { unmount } = render(
        <TestWrapper>
          <NavigationStateHelper />
        </TestWrapper>
      );

      expect(screen.getByTestId("current-screen")).toHaveTextContent(String(expectedScreen));
      unmount();
    }
  });
});

describe("Critical User Workflow: Touch Target Accessibility", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/home");
  });

  /**
   * Test 8: Dock icons meet 44x44px touch target requirement
   */
  it("dock icons have minimum 44x44px touch targets", async () => {
    const BottomDock = (await import("@/components/shell/BottomDock")).BottomDock;

    render(
      <TestWrapper>
        <BottomDock />
      </TestWrapper>
    );

    const dock = screen.getByRole("navigation");
    const dockIcons = dock.querySelectorAll('[data-testid^="dock-icon-"]');

    // Each dock icon should have min-w-[44px] and min-h-[44px]
    dockIcons.forEach((icon) => {
      // Check for the touch target sizing classes (min-w-[44px] or equivalent)
      expect(icon.className).toMatch(/min-w-\[44px\]/);
      expect(icon.className).toMatch(/min-h-\[44px\]/);
    });
  });
});

describe("Critical User Workflow: Screen Title Updates", () => {
  /**
   * Test 9: Screen title correctly reflects current screen
   */
  it("navigation context provides correct screen titles", () => {
    const titles = ["", "Home", "Brand Intelligence", "Translation Layer", "Apps", "Governance", "Insights"];
    const routes = ["/", "/home", "/intelligence", "/translation", "/apps", "/governance", "/insights"];

    for (let i = 0; i < routes.length; i++) {
      mockPathname.mockReturnValue(routes[i]);

      const { unmount } = render(
        <TestWrapper>
          <NavigationStateHelper />
        </TestWrapper>
      );

      expect(screen.getByTestId("current-title")).toHaveTextContent(titles[i]);
      unmount();
    }
  });
});

describe("Critical User Workflow: Responsive Grid Behavior", () => {
  /**
   * Test 10: AppGrid has correct CSS classes for responsive columns
   */
  it("AppGrid renders with responsive column classes", async () => {
    mockPathname.mockReturnValue("/home");
    const AppGrid = (await import("@/components/home/AppGrid")).AppGrid;
    const { mockApps } = await import("@/lib/mockData");

    render(
      <TestWrapper>
        <AppGrid apps={mockApps.slice(0, 6)} />
      </TestWrapper>
    );

    const grid = screen.getByTestId("app-grid");

    // Verify responsive column classes are present
    // Mobile: grid-cols-2, Tablet: md:grid-cols-3, Desktop: lg:grid-cols-4
    expect(grid.className).toMatch(/grid-cols-2/);
    expect(grid.className).toMatch(/md:grid-cols-3/);
    expect(grid.className).toMatch(/lg:grid-cols-4/);
  });
});
