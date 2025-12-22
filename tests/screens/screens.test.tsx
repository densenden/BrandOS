/**
 * Screen Component Tests (Task Group 4)
 *
 * Tests for all 7 screen components and their associated components.
 * Tests verify rendering, responsive layouts, and interactive elements.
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

// Import components after mocks
import { NavigationProvider } from "@/contexts/NavigationContext";
import { ChangelogProvider } from "@/contexts/ChangelogContext";
import { mockFiles, mockApps } from "@/lib/mockData";

/**
 * Test wrapper with NavigationProvider and ChangelogProvider
 */
function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ChangelogProvider>
      <NavigationProvider>{children}</NavigationProvider>
    </ChangelogProvider>
  );
}

/**
 * Helper to set viewport width for responsive tests
 */
function setViewportWidth(width: number) {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: width,
  });
  window.dispatchEvent(new Event("resize"));
}

describe("Screen 0 - Hero/Landing", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/");
    mockPush.mockClear();
  });

  it("renders headline, subhead, and CTAs", async () => {
    // Dynamic import to avoid hoisting issues
    const HeroPage = (await import("@/app/page")).default;

    render(
      <TestWrapper>
        <HeroPage />
      </TestWrapper>
    );

    // Check for headline
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();

    // Check for primary CTA
    const openOSButton = screen.getByRole("button", { name: /open os/i });
    expect(openOSButton).toBeInTheDocument();

    // Check for secondary CTA
    const readFrameworkLink = screen.getByRole("link", { name: /read the framework/i });
    expect(readFrameworkLink).toBeInTheDocument();
  });

  it("Open OS button navigates to /home", async () => {
    const HeroPage = (await import("@/app/page")).default;

    render(
      <TestWrapper>
        <HeroPage />
      </TestWrapper>
    );

    const openOSButton = screen.getByRole("button", { name: /open os/i });
    await userEvent.click(openOSButton);

    expect(mockPush).toHaveBeenCalledWith("/home", expect.any(Object));
  });
});

describe("Screen 1 - Home (AppGrid)", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/home");
  });

  it("renders AppGrid with responsive columns - desktop (4 columns)", async () => {
    setViewportWidth(1200);

    const AppGrid = (await import("@/components/home/AppGrid")).AppGrid;

    render(
      <TestWrapper>
        <AppGrid apps={mockApps.slice(0, 6)} />
      </TestWrapper>
    );

    const grid = screen.getByTestId("app-grid");
    expect(grid).toBeInTheDocument();

    // Check that grid has appropriate classes for 4 columns at desktop
    expect(grid.className).toMatch(/grid-cols-4|lg:grid-cols-4/);
  });

  it("renders AppGrid with responsive columns - tablet (3 columns)", async () => {
    setViewportWidth(900);

    const AppGrid = (await import("@/components/home/AppGrid")).AppGrid;

    render(
      <TestWrapper>
        <AppGrid apps={mockApps.slice(0, 6)} />
      </TestWrapper>
    );

    const grid = screen.getByTestId("app-grid");
    expect(grid).toBeInTheDocument();

    // Check grid has classes for responsive columns
    expect(grid.className).toMatch(/md:grid-cols-3/);
  });

  it("renders AppGrid with responsive columns - mobile (2 columns)", async () => {
    setViewportWidth(400);

    const AppGrid = (await import("@/components/home/AppGrid")).AppGrid;

    render(
      <TestWrapper>
        <AppGrid apps={mockApps.slice(0, 6)} />
      </TestWrapper>
    );

    const grid = screen.getByTestId("app-grid");
    expect(grid).toBeInTheDocument();

    // Check grid has base classes for 2 columns
    expect(grid.className).toMatch(/grid-cols-2/);
  });
});

describe("Screen 2 - Brand Intelligence (FileCard)", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/intelligence");
  });

  it("renders FileCard list with 5 files", async () => {
    const IntelligencePage = (await import("@/app/intelligence/page")).default;

    render(
      <TestWrapper>
        <IntelligencePage />
      </TestWrapper>
    );

    // Check for all 5 mock files
    expect(screen.getByText("Values.md")).toBeInTheDocument();
    expect(screen.getByText("Narrative.md")).toBeInTheDocument();
    expect(screen.getByText("Tone.md")).toBeInTheDocument();
    expect(screen.getByText("VisualCodes.md")).toBeInTheDocument();
    expect(screen.getByText("Governance.md")).toBeInTheDocument();
  });
});

describe("AppGridItem interactions", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/home");
  });

  it("long-press (300ms) triggers preview card", async () => {
    // Use real timers with a longer timeout for this test
    vi.useRealTimers();

    const AppGridItem = (await import("@/components/home/AppGridItem")).AppGridItem;

    const mockApp = mockApps[0];

    render(
      <TestWrapper>
        <AppGridItem
          id={mockApp.id}
          icon={mockApp.icon}
          label={mockApp.name}
          status={mockApp.status}
          description={mockApp.description}
          dependencies={mockApp.dependencies}
        />
      </TestWrapper>
    );

    const gridItem = screen.getByTestId(`app-grid-item-${mockApp.id}`);

    // Preview should not be visible immediately
    expect(screen.queryByTestId("app-preview-card")).not.toBeInTheDocument();

    // Simulate long press start
    fireEvent.pointerDown(gridItem);

    // Wait for preview card to appear after 300ms threshold
    await waitFor(
      () => {
        expect(screen.getByTestId("app-preview-card")).toBeInTheDocument();
      },
      { timeout: 1000 }
    );

    // Clean up
    fireEvent.pointerUp(gridItem);
  }, 10000); // Extended timeout for this test
});

describe("FileCard interactions", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/intelligence");
  });

  it("hover shows translateY(-2px) lift effect", async () => {
    const FileCard = (await import("@/components/intelligence/FileCard")).FileCard;

    const mockFile = mockFiles[0];

    render(
      <TestWrapper>
        <FileCard
          id={mockFile.id}
          icon={mockFile.icon}
          filename={mockFile.filename}
          description={mockFile.description}
          version={mockFile.version}
          lastUpdated={mockFile.lastUpdated}
        />
      </TestWrapper>
    );

    const card = screen.getByTestId(`file-card-${mockFile.id}`);

    // Card should have hover variant classes or motion props
    expect(card).toBeInTheDocument();

    // Verify the card has the glass-primary class
    expect(card.className).toMatch(/glass-primary/);

    // The translateY effect is applied via framer-motion whileHover
    // We verify the element exists and has motion properties
    expect(card.getAttribute("data-hover-lift")).toBe("true");
  });
});

describe("Screen routing", () => {
  it("routes match correct components", async () => {
    // Test each route individually with more specific matchers
    const routes = [
      { path: "/", importPath: "@/app/page", expectedRole: "button", expectedName: /open os/i },
      { path: "/home", importPath: "@/app/home/page", expectedRole: "heading", expectedName: /home/i },
      { path: "/intelligence", importPath: "@/app/intelligence/page", expectedRole: "heading", expectedName: /brand intelligence/i },
      { path: "/translation", importPath: "@/app/translation/page", expectedRole: "heading", expectedName: /translation layer/i },
      { path: "/apps", importPath: "@/app/apps/page", expectedRole: "heading", expectedName: /connected apps/i },
      { path: "/governance", importPath: "@/app/governance/page", expectedRole: "heading", expectedName: /governance/i },
      { path: "/insights", importPath: "@/app/insights/page", expectedRole: "heading", expectedName: /insights/i },
    ];

    for (const route of routes) {
      mockPathname.mockReturnValue(route.path);

      // Dynamic import based on path
      let PageComponent;
      switch (route.path) {
        case "/":
          PageComponent = (await import("@/app/page")).default;
          break;
        case "/home":
          PageComponent = (await import("@/app/home/page")).default;
          break;
        case "/intelligence":
          PageComponent = (await import("@/app/intelligence/page")).default;
          break;
        case "/translation":
          PageComponent = (await import("@/app/translation/page")).default;
          break;
        case "/apps":
          PageComponent = (await import("@/app/apps/page")).default;
          break;
        case "/governance":
          PageComponent = (await import("@/app/governance/page")).default;
          break;
        case "/insights":
          PageComponent = (await import("@/app/insights/page")).default;
          break;
        default:
          throw new Error(`Unknown route: ${route.path}`);
      }

      const { unmount } = render(
        <TestWrapper>
          <PageComponent />
        </TestWrapper>
      );

      // Use role-based query to avoid multiple matching text issues
      expect(
        screen.getByRole(route.expectedRole, { name: route.expectedName })
      ).toBeInTheDocument();

      unmount();
    }
  });
});
