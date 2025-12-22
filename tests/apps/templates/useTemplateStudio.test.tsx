/**
 * useTemplateStudio Hook Tests
 *
 * Tests for the Template Studio custom hook.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useTemplateStudio } from "@/hooks/useTemplateStudio";

// Mock fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("useTemplateStudio", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFetch.mockReset();
  });

  it("initializes with default category", () => {
    const { result } = renderHook(() => useTemplateStudio());

    expect(result.current.activeCategory).toBe("email");
  });

  it("initializes with provided category", () => {
    const { result } = renderHook(() =>
      useTemplateStudio({ initialCategory: "social" })
    );

    expect(result.current.activeCategory).toBe("social");
  });

  it("changes active category", () => {
    const { result } = renderHook(() => useTemplateStudio());

    act(() => {
      result.current.setActiveCategory("document");
    });

    expect(result.current.activeCategory).toBe("document");
  });

  it("filters templates by active category", () => {
    const { result } = renderHook(() => useTemplateStudio());

    // Default is email
    expect(
      result.current.filteredTemplates.every((t) => t.category === "email")
    ).toBe(true);

    // Change to social
    act(() => {
      result.current.setActiveCategory("social");
    });

    expect(
      result.current.filteredTemplates.every((t) => t.category === "social")
    ).toBe(true);
  });

  it("tracks template usage", () => {
    const { result } = renderHook(() => useTemplateStudio());

    const initialTemplate = result.current.templates.find(
      (t) => t.id === "email-welcome"
    );
    const initialCount = initialTemplate?.usageCount || 0;

    act(() => {
      result.current.trackUsage("email-welcome");
    });

    const updatedTemplate = result.current.templates.find(
      (t) => t.id === "email-welcome"
    );
    expect(updatedTemplate?.usageCount).toBe(initialCount + 1);
  });

  it("generates template successfully", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ content: "Generated content" }),
    });

    const { result } = renderHook(() => useTemplateStudio());

    let generatedContent: string = "";

    await act(async () => {
      generatedContent = await result.current.generateTemplate({
        templateType: "email-welcome",
        context: "Test context",
      });
    });

    expect(generatedContent).toBe("Generated content");
    expect(mockFetch).toHaveBeenCalledWith("/api/ai/generate", expect.any(Object));
  });

  it("handles generation error", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ error: "API Error" }),
    });

    const { result } = renderHook(() => useTemplateStudio());

    // Call generateTemplate and expect it to throw
    let error: unknown = null;
    await act(async () => {
      try {
        await result.current.generateTemplate({
          templateType: "email-welcome",
          context: "Test",
        });
      } catch (e) {
        error = e;
      }
    });

    expect(error).not.toBeNull();
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toBe("API Error");

    // The error should be set in state after the act completes
    await waitFor(() => {
      expect(result.current.generateError).toBe("API Error");
    });
  });

  it("clears error", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ error: "API Error" }),
    });

    const { result } = renderHook(() => useTemplateStudio());

    // Generate error
    await act(async () => {
      try {
        await result.current.generateTemplate({
          templateType: "email-welcome",
          context: "Test",
        });
      } catch {
        // Expected
      }
    });

    // Wait for error state to be set
    await waitFor(() => {
      expect(result.current.generateError).toBe("API Error");
    });

    // Clear error
    act(() => {
      result.current.clearError();
    });

    expect(result.current.generateError).toBeNull();
  });

  it("provides brand context", () => {
    const { result } = renderHook(() => useTemplateStudio());

    expect(result.current.brandContext).toBeDefined();
    expect(result.current.brandContext.values).toBeDefined();
    expect(result.current.brandContext.tone).toBeDefined();
  });
});
