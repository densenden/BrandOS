/**
 * mockTemplates Tests
 *
 * Tests for the mock templates data and helper functions.
 */
import { describe, it, expect } from "vitest";
import {
  mockTemplates,
  getTemplatesByCategory,
  getTemplateById,
  getCategoryCounts,
  getMostUsedTemplates,
  categoryLabels,
  type TemplateCategory,
} from "@/lib/mockTemplates";

describe("mockTemplates", () => {
  describe("mockTemplates array", () => {
    it("contains templates", () => {
      expect(mockTemplates.length).toBeGreaterThan(0);
    });

    it("has required fields for each template", () => {
      mockTemplates.forEach((template) => {
        expect(template.id).toBeDefined();
        expect(template.name).toBeDefined();
        expect(template.description).toBeDefined();
        expect(template.content).toBeDefined();
        expect(template.category).toBeDefined();
        expect(typeof template.usageCount).toBe("number");
        expect(template.createdAt).toBeInstanceOf(Date);
        expect(template.updatedAt).toBeInstanceOf(Date);
      });
    });

    it("has templates in all categories", () => {
      const categories: TemplateCategory[] = [
        "email",
        "social",
        "presentation",
        "document",
      ];

      categories.forEach((category) => {
        const templates = mockTemplates.filter((t) => t.category === category);
        expect(templates.length).toBeGreaterThan(0);
      });
    });
  });

  describe("categoryLabels", () => {
    it("has labels for all categories", () => {
      expect(categoryLabels.email).toBe("Email");
      expect(categoryLabels.social).toBe("Social");
      expect(categoryLabels.presentation).toBe("Presentation");
      expect(categoryLabels.document).toBe("Document");
    });
  });

  describe("getTemplatesByCategory", () => {
    it("returns only templates of specified category", () => {
      const emailTemplates = getTemplatesByCategory("email");

      expect(emailTemplates.length).toBeGreaterThan(0);
      emailTemplates.forEach((template) => {
        expect(template.category).toBe("email");
      });
    });

    it("returns empty array for non-existent category", () => {
      const templates = getTemplatesByCategory("nonexistent" as TemplateCategory);
      expect(templates).toEqual([]);
    });
  });

  describe("getTemplateById", () => {
    it("returns template with matching id", () => {
      const template = getTemplateById("email-welcome");

      expect(template).toBeDefined();
      expect(template?.id).toBe("email-welcome");
      expect(template?.name).toBe("Welcome Email");
    });

    it("returns undefined for non-existent id", () => {
      const template = getTemplateById("nonexistent");
      expect(template).toBeUndefined();
    });
  });

  describe("getCategoryCounts", () => {
    it("returns counts for all categories", () => {
      const counts = getCategoryCounts();

      expect(counts.email).toBeGreaterThan(0);
      expect(counts.social).toBeGreaterThan(0);
      expect(counts.presentation).toBeGreaterThan(0);
      expect(counts.document).toBeGreaterThan(0);
    });

    it("counts match actual template counts", () => {
      const counts = getCategoryCounts();

      expect(counts.email).toBe(
        mockTemplates.filter((t) => t.category === "email").length
      );
      expect(counts.social).toBe(
        mockTemplates.filter((t) => t.category === "social").length
      );
    });
  });

  describe("getMostUsedTemplates", () => {
    it("returns templates sorted by usage count", () => {
      const topTemplates = getMostUsedTemplates(5);

      expect(topTemplates.length).toBeLessThanOrEqual(5);

      for (let i = 0; i < topTemplates.length - 1; i++) {
        expect(topTemplates[i].usageCount).toBeGreaterThanOrEqual(
          topTemplates[i + 1].usageCount
        );
      }
    });

    it("respects limit parameter", () => {
      const topTemplates = getMostUsedTemplates(3);
      expect(topTemplates.length).toBeLessThanOrEqual(3);
    });

    it("uses default limit of 5", () => {
      const topTemplates = getMostUsedTemplates();
      expect(topTemplates.length).toBeLessThanOrEqual(5);
    });
  });
});
