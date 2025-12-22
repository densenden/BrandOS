/**
 * useBrandChat Hook Tests
 *
 * Tests for the brand chat hook functionality.
 */
import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useBrandChat } from "@/hooks/useBrandChat";
import type { BrandContext } from "@/lib/ai/anthropic";

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("useBrandChat", () => {
  const mockBrandContext: BrandContext = {
    values: "Test values",
    tone: "Test tone",
    narrative: "Test narrative",
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("initializes with empty messages", () => {
    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    expect(result.current.messages).toEqual([]);
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("adds user message when sending", async () => {
    // Mock streaming response
    const mockReader = {
      read: vi
        .fn()
        .mockResolvedValueOnce({
          done: false,
          value: new TextEncoder().encode("Hello "),
        })
        .mockResolvedValueOnce({
          done: false,
          value: new TextEncoder().encode("there!"),
        })
        .mockResolvedValueOnce({ done: true, value: undefined }),
    };

    const mockBody = {
      getReader: () => mockReader,
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      body: mockBody,
    });

    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    await act(async () => {
      await result.current.sendMessage("Hello");
    });

    // User message should be added
    expect(result.current.messages[0].role).toBe("user");
    expect(result.current.messages[0].content).toBe("Hello");

    // Wait for streaming to complete
    await waitFor(() => {
      expect(result.current.isStreaming).toBe(false);
    });

    // Assistant message should contain streamed content
    expect(result.current.messages[1].role).toBe("assistant");
    expect(result.current.messages[1].content).toBe("Hello there!");
  });

  it("handles empty messages", async () => {
    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    await act(async () => {
      await result.current.sendMessage("");
    });

    expect(result.current.messages).toEqual([]);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("handles whitespace-only messages", async () => {
    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    await act(async () => {
      await result.current.sendMessage("   ");
    });

    expect(result.current.messages).toEqual([]);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("clears messages when clearMessages is called", async () => {
    // Setup mock for initial message
    const mockReader = {
      read: vi
        .fn()
        .mockResolvedValueOnce({
          done: false,
          value: new TextEncoder().encode("Response"),
        })
        .mockResolvedValueOnce({ done: true, value: undefined }),
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      body: { getReader: () => mockReader },
    });

    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    // Send a message first
    await act(async () => {
      await result.current.sendMessage("Hello");
    });

    await waitFor(() => {
      expect(result.current.messages.length).toBeGreaterThan(0);
    });

    // Clear messages
    act(() => {
      result.current.clearMessages();
    });

    expect(result.current.messages).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("sets error on fetch failure", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    await act(async () => {
      await result.current.sendMessage("Hello");
    });

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });

    expect(result.current.error?.message).toContain("HTTP error");
  });

  it("handles missing response body", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      body: null,
    });

    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    await act(async () => {
      await result.current.sendMessage("Hello");
    });

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });

    expect(result.current.error?.message).toBe("No response body");
  });

  it("prevents sending while streaming", async () => {
    // Create a never-resolving promise to keep streaming state
    const mockReader = {
      read: vi.fn().mockReturnValue(new Promise(() => {})),
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      body: { getReader: () => mockReader },
    });

    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    // Start first message (will hang)
    act(() => {
      result.current.sendMessage("First");
    });

    // Wait for streaming to start
    await waitFor(() => {
      expect(result.current.isStreaming).toBe(true);
    });

    // Try to send second message
    await act(async () => {
      await result.current.sendMessage("Second");
    });

    // Should only have called fetch once
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it("sends correct request body", async () => {
    const mockReader = {
      read: vi.fn().mockResolvedValue({ done: true, value: undefined }),
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      body: { getReader: () => mockReader },
    });

    const { result } = renderHook(() => useBrandChat(mockBrandContext));

    await act(async () => {
      await result.current.sendMessage("Test message");
    });

    expect(mockFetch).toHaveBeenCalledWith("/api/ai/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: expect.stringContaining("Test message"),
      signal: expect.any(AbortSignal),
    });

    // Verify body structure
    const callArgs = mockFetch.mock.calls[0];
    const body = JSON.parse(callArgs[1].body);
    expect(body.messages[0]).toEqual({ role: "user", content: "Test message" });
    expect(body.brandContext).toEqual(mockBrandContext);
  });
});
