/**
 * useWritingAssistant Hook Tests
 *
 * Tests for the writing assistant hook that manages AI calls.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useWritingAssistant } from "@/hooks/useWritingAssistant";
import { BrandContextProvider } from "@/contexts/BrandContext";
import type { ReactNode } from "react";

// Mock fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

// Wrapper component with BrandContext
const wrapper = ({ children }: { children: ReactNode }) => (
  <BrandContextProvider>{children}</BrandContextProvider>
);

describe("useWritingAssistant", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("initializes with empty state", async () => {
    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    // Wait for BrandContext to finish loading
    await waitFor(() => {
      expect(result.current.content).toBe("");
      expect(result.current.improvedContent).toBe("");
      expect(result.current.alignmentScore).toBeNull();
      expect(result.current.suggestions).toEqual([]);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  it("updates content when setContent is called", async () => {
    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("New content");
    });

    expect(result.current.content).toBe("New content");
  });

  it("shows error when trying to improve empty content", async () => {
    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    await act(async () => {
      await result.current.improveContent();
    });

    expect(result.current.error).toBe("Please enter some content to improve");
  });

  it("calls API endpoints when improving content", async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ content: "Improved content" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ score: 85, suggestions: ["Suggestion 1"] }),
      });

    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("Original content");
    });

    await act(async () => {
      await result.current.improveContent();
    });

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(mockFetch).toHaveBeenCalledWith(
      "/api/ai/generate",
      expect.objectContaining({
        method: "POST",
        body: expect.stringContaining('"type":"brand-safe"'),
      })
    );
    expect(mockFetch).toHaveBeenCalledWith(
      "/api/ai/generate",
      expect.objectContaining({
        method: "POST",
        body: expect.stringContaining('"type":"alignment"'),
      })
    );
  });

  it("sets improved content after successful API call", async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ content: "Improved content" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ score: 85, suggestions: [] }),
      });

    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("Original content");
    });

    await act(async () => {
      await result.current.improveContent();
    });

    expect(result.current.improvedContent).toBe("Improved content");
    expect(result.current.alignmentScore).toBe(85);
  });

  it("handles API errors gracefully", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: "API error" }),
    });

    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("Content");
    });

    await act(async () => {
      await result.current.improveContent();
    });

    expect(result.current.error).toBe("API error");
  });

  it("applies changes to content", async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ content: "Improved content" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ score: 85, suggestions: [] }),
      });

    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("Original");
    });

    await act(async () => {
      await result.current.improveContent();
    });

    expect(result.current.improvedContent).toBe("Improved content");

    act(() => {
      result.current.applyChanges();
    });

    expect(result.current.content).toBe("Improved content");
    expect(result.current.improvedContent).toBe("");
    expect(result.current.alignmentScore).toBeNull();
  });

  it("clears all state when clearAll is called", async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ content: "Improved" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ score: 85, suggestions: ["Test"] }),
      });

    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("Content");
    });

    await act(async () => {
      await result.current.improveContent();
    });

    act(() => {
      result.current.clearAll();
    });

    expect(result.current.content).toBe("");
    expect(result.current.improvedContent).toBe("");
    expect(result.current.alignmentScore).toBeNull();
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("sets loading state during API calls", async () => {
    let resolveFirst: (value: unknown) => void;
    const firstPromise = new Promise((resolve) => {
      resolveFirst = resolve;
    });

    mockFetch.mockImplementation(() => firstPromise);

    const { result } = renderHook(() => useWritingAssistant(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setContent("Content");
    });

    let improvePromise: Promise<void>;
    act(() => {
      improvePromise = result.current.improveContent();
    });

    // Should be loading
    expect(result.current.isLoading).toBe(true);

    // Resolve the API call
    resolveFirst!({
      ok: true,
      json: async () => ({ content: "Done" }),
    });

    await act(async () => {
      await improvePromise;
    });

    expect(result.current.isLoading).toBe(false);
  });
});
