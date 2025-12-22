/**
 * Document State Management Tests
 *
 * Tests for Task Group 2: Document Context & State Management
 * Focus on DocumentProvider, useDocument hook, and localStorage draft management.
 */

import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { render, screen, act, waitFor } from "@testing-library/react";
import { renderHook } from "@testing-library/react";
import React from "react";
import { DocumentProvider, useDocumentContext } from "@/contexts/DocumentContext";
import { useDocument } from "@/hooks/useDocument";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      store = {};
    }),
    get store() {
      return store;
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

// Wrapper component for testing hooks with context
function TestWrapper({ children }: { children: React.ReactNode }) {
  return <DocumentProvider>{children}</DocumentProvider>;
}

describe("DocumentProvider", () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it("wraps children and provides context", () => {
    function TestChild() {
      const context = useDocumentContext();
      return <div data-testid="context-value">{context ? "has-context" : "no-context"}</div>;
    }

    render(
      <DocumentProvider>
        <TestChild />
      </DocumentProvider>
    );

    expect(screen.getByTestId("context-value")).toHaveTextContent("has-context");
  });

  it("throws error when useDocumentContext is used outside provider", () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    function TestChild() {
      useDocumentContext();
      return null;
    }

    expect(() => render(<TestChild />)).toThrow(
      "useDocumentContext must be used within a DocumentProvider"
    );

    consoleSpy.mockRestore();
  });
});

describe("useDocument hook", () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it("returns current document state", () => {
    const { result } = renderHook(() => useDocument(), {
      wrapper: TestWrapper,
    });

    expect(result.current.document).toBeNull();
    expect(result.current.content).toBe("");
    expect(result.current.isDirty).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("loadDocument updates context with document content", async () => {
    const { result } = renderHook(() => useDocument(), {
      wrapper: TestWrapper,
    });

    await act(async () => {
      result.current.loadDocument("tone");
    });

    expect(result.current.document).not.toBeNull();
    expect(result.current.document?.id).toBe("tone");
    expect(result.current.document?.filename).toBe("Tone.md");
    expect(result.current.content).toContain("# Tone Guidelines");
    expect(result.current.isLoading).toBe(false);
  });

  it("updateContent marks document as dirty", async () => {
    const { result } = renderHook(() => useDocument(), {
      wrapper: TestWrapper,
    });

    await act(async () => {
      result.current.loadDocument("tone");
    });

    expect(result.current.isDirty).toBe(false);

    await act(async () => {
      result.current.updateContent("Modified content");
    });

    expect(result.current.content).toBe("Modified content");
    expect(result.current.isDirty).toBe(true);
  });
});

describe("localStorage Draft Management", () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("saveDraft persists content to localStorage with correct key pattern", async () => {
    const { result } = renderHook(() => useDocument(), {
      wrapper: TestWrapper,
    });

    await act(async () => {
      result.current.loadDocument("tone");
    });

    await act(async () => {
      result.current.updateContent("Draft content for testing");
    });

    await act(async () => {
      result.current.saveDraft();
    });

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "brandos-draft-tone",
      expect.any(String)
    );
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "brandos-draft-meta-tone",
      expect.any(String)
    );

    // Verify the content saved
    const savedContent = localStorageMock.store["brandos-draft-tone"];
    expect(savedContent).toBe("Draft content for testing");
  });

  it("restoreDraft retrieves content from localStorage", async () => {
    // Pre-populate localStorage
    const draftContent = "Previously saved draft content";
    const draftMeta = JSON.stringify({
      documentId: "tone",
      lastSaved: new Date().toISOString(),
      hasChanges: true,
    });

    localStorageMock.store["brandos-draft-tone"] = draftContent;
    localStorageMock.store["brandos-draft-meta-tone"] = draftMeta;

    const { result } = renderHook(() => useDocument(), {
      wrapper: TestWrapper,
    });

    await act(async () => {
      result.current.loadDocument("tone");
    });

    // Check that pending draft is detected
    expect(result.current.pendingDraft).not.toBeNull();
    expect(result.current.pendingDraft?.content).toBe(draftContent);

    // Accept the draft
    await act(async () => {
      result.current.acceptDraft();
    });

    expect(result.current.content).toBe(draftContent);
  });

  it("clearDraft removes localStorage entry", async () => {
    // Pre-populate localStorage
    localStorageMock.store["brandos-draft-tone"] = "Some draft";
    localStorageMock.store["brandos-draft-meta-tone"] = JSON.stringify({
      documentId: "tone",
      lastSaved: new Date().toISOString(),
      hasChanges: true,
    });

    const { result } = renderHook(() => useDocument(), {
      wrapper: TestWrapper,
    });

    await act(async () => {
      result.current.loadDocument("tone");
    });

    await act(async () => {
      result.current.clearDraft();
    });

    expect(localStorageMock.removeItem).toHaveBeenCalledWith("brandos-draft-tone");
    expect(localStorageMock.removeItem).toHaveBeenCalledWith("brandos-draft-meta-tone");
  });
});
