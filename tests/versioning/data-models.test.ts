/**
 * Data Models Tests for Brand Intelligence + Versioning
 *
 * Tests for Task Group 1: Data Models & Mock Data Extension
 * Focus on type definitions, mock data content, and helper functions.
 */

import { describe, it, expect } from "vitest";
import type {
  BrandDocument,
  DocumentVersion,
  ImpactedItem,
  DraftMetadata,
  FileItem,
} from "@/types";
import {
  mockDocumentContent,
  mockVersionHistory,
  mockFiles,
  getDocumentById,
  getDocumentBySlug,
  getVersionHistory,
  getLatestVersion,
  getImpactedItemsForDocument,
} from "@/lib/mockData";

describe("Data Models - Type Definitions", () => {
  it("BrandDocument interface extends FileItem with content and slug", () => {
    // Create a mock BrandDocument and verify it has all required fields
    const mockBrandDocument: BrandDocument = {
      id: "test-doc",
      filename: "Test.md",
      description: "A test document",
      version: "v1.0.0",
      lastUpdated: new Date(),
      icon: "FileText",
      content: "# Test Content\n\nThis is markdown.",
      slug: "test",
    };

    // Verify FileItem fields exist
    expect(mockBrandDocument).toHaveProperty("id");
    expect(mockBrandDocument).toHaveProperty("filename");
    expect(mockBrandDocument).toHaveProperty("description");
    expect(mockBrandDocument).toHaveProperty("version");
    expect(mockBrandDocument).toHaveProperty("lastUpdated");
    expect(mockBrandDocument).toHaveProperty("icon");

    // Verify BrandDocument-specific fields
    expect(mockBrandDocument).toHaveProperty("content");
    expect(mockBrandDocument).toHaveProperty("slug");
    expect(typeof mockBrandDocument.content).toBe("string");
    expect(typeof mockBrandDocument.slug).toBe("string");
  });

  it("DocumentVersion interface has all required fields", () => {
    const mockVersion: DocumentVersion = {
      id: "version-1",
      documentId: "test-doc",
      versionNumber: "v1.0.0",
      content: "# Content",
      changeSummary: "Initial version",
      author: "Test Author",
      createdAt: new Date(),
    };

    expect(mockVersion).toHaveProperty("id");
    expect(mockVersion).toHaveProperty("documentId");
    expect(mockVersion).toHaveProperty("versionNumber");
    expect(mockVersion).toHaveProperty("content");
    expect(mockVersion).toHaveProperty("changeSummary");
    expect(mockVersion).toHaveProperty("author");
    expect(mockVersion).toHaveProperty("createdAt");
    expect(mockVersion.createdAt instanceof Date).toBe(true);
  });
});

describe("Mock Data - Document Content", () => {
  it("mockDocumentContent returns markdown string for each document ID", () => {
    const documentIds = ["values", "narrative", "tone", "visual-codes", "governance"];

    documentIds.forEach((docId) => {
      const content = mockDocumentContent[docId];
      expect(content).toBeDefined();
      expect(typeof content).toBe("string");
      expect(content.length).toBeGreaterThan(100); // Should have substantial content
      expect(content).toContain("#"); // Should contain markdown headings
    });
  });

  it("mockVersionHistory returns version array for each document ID", () => {
    const documentIds = ["values", "narrative", "tone", "visual-codes", "governance"];

    documentIds.forEach((docId) => {
      const versions = mockVersionHistory[docId];
      expect(versions).toBeDefined();
      expect(Array.isArray(versions)).toBe(true);
      expect(versions.length).toBeGreaterThanOrEqual(2); // At least 2 versions per doc

      // Verify each version has required fields
      versions.forEach((version) => {
        expect(version).toHaveProperty("id");
        expect(version).toHaveProperty("documentId");
        expect(version).toHaveProperty("versionNumber");
        expect(version).toHaveProperty("content");
        expect(version).toHaveProperty("changeSummary");
        expect(version).toHaveProperty("author");
        expect(version).toHaveProperty("createdAt");
      });
    });
  });
});

describe("Helper Functions", () => {
  it("getImpactedItemsForDocument returns correct apps and rulesets for Tone.md", () => {
    const impactedItems = getImpactedItemsForDocument("Tone.md");

    expect(impactedItems).toBeDefined();
    expect(Array.isArray(impactedItems)).toBe(true);

    // Tone.md should impact multiple apps (Ask Brand, Brand Writing, Template Studio)
    const appItems = impactedItems.filter((item) => item.type === "app");
    const rulesetItems = impactedItems.filter((item) => item.type === "ruleset");

    expect(appItems.length).toBeGreaterThanOrEqual(2);
    expect(rulesetItems.length).toBeGreaterThanOrEqual(1);

    // Verify each item has required fields
    impactedItems.forEach((item) => {
      expect(item).toHaveProperty("type");
      expect(item).toHaveProperty("id");
      expect(item).toHaveProperty("name");
      expect(item).toHaveProperty("status");
      expect(["app", "ruleset"]).toContain(item.type);
    });
  });

  it("getDocumentById returns correct document with content", () => {
    const document = getDocumentById("tone");

    expect(document).toBeDefined();
    expect(document?.id).toBe("tone");
    expect(document?.filename).toBe("Tone.md");
    expect(document?.content).toBeDefined();
    expect(document?.content.length).toBeGreaterThan(0);
    expect(document?.slug).toBe("tone");
  });

  it("getDocumentBySlug returns correct document", () => {
    const document = getDocumentBySlug("visual-codes");

    expect(document).toBeDefined();
    expect(document?.id).toBe("visual-codes");
    expect(document?.filename).toBe("VisualCodes.md");
    expect(document?.slug).toBe("visual-codes");
  });

  it("getVersionHistory returns versions sorted newest first", () => {
    const versions = getVersionHistory("tone");

    expect(versions).toBeDefined();
    expect(versions.length).toBeGreaterThanOrEqual(2);

    // Verify sorted newest first
    for (let i = 0; i < versions.length - 1; i++) {
      const currentDate = new Date(versions[i].createdAt).getTime();
      const nextDate = new Date(versions[i + 1].createdAt).getTime();
      expect(currentDate).toBeGreaterThanOrEqual(nextDate);
    }
  });

  it("getLatestVersion returns the most recent version", () => {
    const latestVersion = getLatestVersion("values");
    const allVersions = getVersionHistory("values");

    expect(latestVersion).toBeDefined();
    expect(latestVersion?.id).toBe(allVersions[0].id);
    expect(latestVersion?.versionNumber).toBe("v2.3.0");
  });
});
