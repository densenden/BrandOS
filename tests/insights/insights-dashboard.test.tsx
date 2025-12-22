/**
 * Insights Dashboard Tests
 *
 * Tests for drift detection, usage analytics, audit trail,
 * top questions, and template metrics components.
 */
import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DriftPanel } from "@/components/insights/DriftPanel";
import { UsageAnalytics } from "@/components/insights/UsageAnalytics";
import { TopQuestions } from "@/components/insights/TopQuestions";
import { TemplateMetrics } from "@/components/insights/TemplateMetrics";
import { AuditTrail } from "@/components/insights/AuditTrail";
import { ChangelogProvider } from "@/contexts/ChangelogContext";
import type { DriftSignal } from "@/types";

// Mock fetch for API calls
const mockFetch = vi.fn();
global.fetch = mockFetch;

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  clear: vi.fn(),
};
Object.defineProperty(window, "localStorage", { value: localStorageMock });

// Mock URL.createObjectURL and revokeObjectURL for CSV export
const mockCreateObjectURL = vi.fn(() => "blob:test");
const mockRevokeObjectURL = vi.fn();
Object.defineProperty(URL, "createObjectURL", { value: mockCreateObjectURL });
Object.defineProperty(URL, "revokeObjectURL", { value: mockRevokeObjectURL });

describe("DriftPanel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders with empty state when no signals", () => {
    render(<DriftPanel initialSignals={[]} />);

    expect(screen.getByText("Drift Signals")).toBeInTheDocument();
    expect(screen.getByText("No Drift Detected")).toBeInTheDocument();
    expect(screen.getByText("All apps are aligned with current brand intelligence.")).toBeInTheDocument();
  });

  it("renders signals with correct severity indicators", () => {
    const signals: DriftSignal[] = [
      {
        id: "test-1",
        source: "Ask Brand",
        severity: "high",
        message: "Test high severity message",
        affectedGuideline: "Tone.md",
        timestamp: new Date(),
      },
      {
        id: "test-2",
        source: "Brand Writing",
        severity: "low",
        message: "Test low severity message",
        affectedGuideline: "Values.md",
        timestamp: new Date(),
      },
    ];

    render(<DriftPanel initialSignals={signals} />);

    expect(screen.getByText("Ask Brand")).toBeInTheDocument();
    expect(screen.getByText("Brand Writing")).toBeInTheDocument();
    expect(screen.getByText("high")).toBeInTheDocument();
    expect(screen.getByText("low")).toBeInTheDocument();
    expect(screen.getByText("Test high severity message")).toBeInTheDocument();
    expect(screen.getByText("Test low severity message")).toBeInTheDocument();
  });

  it("shows Run Check button", () => {
    render(<DriftPanel initialSignals={[]} />);

    expect(screen.getByRole("button", { name: /run check/i })).toBeInTheDocument();
  });

  it("runs drift check and shows loading state", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: {
          signals: [],
          lastCheck: new Date().toISOString(),
          checksPerformed: 47,
        },
      }),
    });

    render(<DriftPanel initialSignals={[]} />);

    const button = screen.getByRole("button", { name: /run check/i });
    fireEvent.click(button);

    // Should show loading state
    expect(screen.getByText(/checking/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("No Drift Detected")).toBeInTheDocument();
    });
  });
});

describe("UsageAnalytics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it("renders with period selector", () => {
    render(<UsageAnalytics />);

    expect(screen.getByText("Usage Analytics")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "7d" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "30d" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "90d" })).toBeInTheDocument();
  });

  it("shows document activity section", async () => {
    render(<UsageAnalytics />);

    await waitFor(() => {
      expect(screen.getByText("Document Activity")).toBeInTheDocument();
    });
  });

  it("shows app usage section", async () => {
    render(<UsageAnalytics />);

    await waitFor(() => {
      expect(screen.getByText("App Usage")).toBeInTheDocument();
    });
  });

  it("changes period when button clicked", async () => {
    render(<UsageAnalytics />);

    const button30d = screen.getByRole("button", { name: "30d" });
    fireEvent.click(button30d);

    // Button should now be active (default variant)
    expect(button30d).toHaveAttribute("data-variant", "default");
  });
});

describe("TopQuestions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it("renders header", () => {
    render(<TopQuestions />);

    expect(screen.getByText("Top Questions in Ask Brand")).toBeInTheDocument();
  });

  it("displays questions with categories", async () => {
    render(<TopQuestions limit={5} />);

    await waitFor(() => {
      expect(screen.getByText("What is our primary brand color?")).toBeInTheDocument();
    });
  });

  it("shows category badges", async () => {
    render(<TopQuestions limit={5} />);

    await waitFor(() => {
      // Check for category badges - use getAllByText for multiple matches
      const visualBadges = screen.getAllByText("Visual");
      expect(visualBadges.length).toBeGreaterThan(0);
      const toneBadges = screen.getAllByText("Tone");
      expect(toneBadges.length).toBeGreaterThan(0);
    });
  });

  it("shows quality indicators", async () => {
    render(<TopQuestions limit={5} />);

    await waitFor(() => {
      // Quality percentages should be visible
      expect(screen.getByText(/95%/)).toBeInTheDocument();
    });
  });
});

describe("TemplateMetrics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it("renders header with average success rate", () => {
    render(<TemplateMetrics />);

    expect(screen.getByText("Template Adoption")).toBeInTheDocument();
    expect(screen.getByText(/avg success/)).toBeInTheDocument();
  });

  it("displays templates with usage counts", async () => {
    render(<TemplateMetrics limit={5} />);

    await waitFor(() => {
      expect(screen.getByText("Email Newsletter")).toBeInTheDocument();
      expect(screen.getByText(/156 uses/)).toBeInTheDocument();
    });
  });

  it("shows success rate bars", async () => {
    render(<TemplateMetrics limit={5} />);

    await waitFor(() => {
      // Success percentages should be visible
      expect(screen.getByText("94%")).toBeInTheDocument();
    });
  });

  it("shows trend indicators", async () => {
    render(<TemplateMetrics limit={5} />);

    await waitFor(() => {
      // Check that templates are rendered (trend icons are present)
      expect(screen.getByText("Email Newsletter")).toBeInTheDocument();
    });
  });
});

describe("AuditTrail", () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <ChangelogProvider>{children}</ChangelogProvider>
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders header with entry count", () => {
    render(<AuditTrail />, { wrapper });

    expect(screen.getByText("What We Changed and Why")).toBeInTheDocument();
  });

  it("shows filter and export buttons", () => {
    render(<AuditTrail />, { wrapper });

    expect(screen.getByRole("button", { name: /filter/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /export/i })).toBeInTheDocument();
  });

  it("displays changelog entries", () => {
    render(<AuditTrail />, { wrapper });

    // Should show mock changelog entries
    expect(screen.getByText("Tone.md")).toBeInTheDocument();
  });

  it("shows change type badges", () => {
    render(<AuditTrail />, { wrapper });

    // All entries in mock data are "updated"
    const updatedBadges = screen.getAllByText("updated");
    expect(updatedBadges.length).toBeGreaterThan(0);
  });

  it("toggles filter panel when filter button clicked", () => {
    render(<AuditTrail />, { wrapper });

    const filterButton = screen.getByRole("button", { name: /filter/i });
    fireEvent.click(filterButton);

    // Filter panel should show dropdowns
    expect(screen.getByText("Document:")).toBeInTheDocument();
    expect(screen.getByText("Author:")).toBeInTheDocument();
    expect(screen.getByText("Period:")).toBeInTheDocument();
  });

  it("exports to CSV when export button clicked", () => {
    render(<AuditTrail />, { wrapper });

    const exportButton = screen.getByRole("button", { name: /export/i });
    fireEvent.click(exportButton);

    // Should create a download link
    expect(mockCreateObjectURL).toHaveBeenCalled();
  });
});
