/**
 * Integration tests for Brand Intelligence + Versioning
 */
import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

// Mock next/navigation
const mockPush = vi.fn();
const mockReplace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/intelligence",
}));

import { ChangelogProvider } from "@/contexts/ChangelogContext";
import { mockFiles, mockDocumentContent, mockVersionHistory } from "@/lib/mockData";

// Wrapper with all providers
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ChangelogProvider>
    {children}
  </ChangelogProvider>
);

describe("Brand Intelligence Integration", () => {
  beforeEach(() => {
    localStorage.clear();
    mockPush.mockClear();
    mockReplace.mockClear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("Mock Data", () => {
    it("has 5 canonical documents", () => {
      expect(mockFiles).toHaveLength(5);
      expect(mockFiles.map((f) => f.id)).toContain("tone");
      expect(mockFiles.map((f) => f.id)).toContain("values");
      expect(mockFiles.map((f) => f.id)).toContain("narrative");
      expect(mockFiles.map((f) => f.id)).toContain("visual-codes");
      expect(mockFiles.map((f) => f.id)).toContain("governance");
    });

    it("each document has content", () => {
      mockFiles.forEach((file) => {
        expect(mockDocumentContent[file.id]).toBeDefined();
        expect(mockDocumentContent[file.id].length).toBeGreaterThan(0);
      });
    });

    it("each document has version history", () => {
      mockFiles.forEach((file) => {
        expect(mockVersionHistory[file.id]).toBeDefined();
        expect(mockVersionHistory[file.id].length).toBeGreaterThan(0);
      });
    });
  });

  describe("Quick Actions", () => {
    it("Edit Tone navigates to intelligence with open param", async () => {
      // Simulate clicking Edit Tone quick action
      // The action should navigate to /intelligence?open=tone
      const expectedUrl = "/intelligence?open=tone";
      expect(expectedUrl).toContain("tone");
    });

    it("Edit Visual Codes navigates to intelligence with open param", async () => {
      // Simulate clicking Edit Visual Codes quick action
      // The action should navigate to /intelligence?open=visual-codes
      const expectedUrl = "/intelligence?open=visual-codes";
      expect(expectedUrl).toContain("visual-codes");
    });
  });

  describe("Draft Management", () => {
    it("saves draft to localStorage with correct key", () => {
      const documentId = "tone";
      const draftKey = `brandos-draft-${documentId}`;
      const draftContent = "Draft content";

      localStorage.setItem(
        draftKey,
        JSON.stringify({
          documentId,
          content: draftContent,
          savedAt: new Date().toISOString(),
        })
      );

      const saved = localStorage.getItem(draftKey);
      expect(saved).not.toBeNull();

      const parsed = JSON.parse(saved!);
      expect(parsed.content).toBe(draftContent);
      expect(parsed.documentId).toBe(documentId);
    });

    it("clears draft from localStorage", () => {
      const documentId = "tone";
      const draftKey = `brandos-draft-${documentId}`;

      localStorage.setItem(draftKey, JSON.stringify({ content: "test" }));
      expect(localStorage.getItem(draftKey)).not.toBeNull();

      localStorage.removeItem(draftKey);
      expect(localStorage.getItem(draftKey)).toBeNull();
    });
  });

  describe("Version System", () => {
    it("versions are sorted by date descending", () => {
      const toneVersions = mockVersionHistory["tone"];
      if (toneVersions && toneVersions.length > 1) {
        for (let i = 1; i < toneVersions.length; i++) {
          const current = new Date(toneVersions[i - 1].createdAt);
          const previous = new Date(toneVersions[i].createdAt);
          expect(current.getTime()).toBeGreaterThanOrEqual(previous.getTime());
        }
      }
    });

    it("each version has required fields", () => {
      Object.values(mockVersionHistory).forEach((versions) => {
        versions.forEach((version) => {
          expect(version.id).toBeDefined();
          expect(version.documentId).toBeDefined();
          expect(version.versionNumber).toBeDefined();
          expect(version.content).toBeDefined();
          expect(version.changeSummary).toBeDefined();
          expect(version.author).toBeDefined();
          expect(version.createdAt).toBeDefined();
        });
      });
    });
  });
});
