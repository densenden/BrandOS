/**
 * useTemplateStudio Hook
 *
 * Manages Template Studio state and AI template generation.
 * Provides template filtering, generation, and usage tracking.
 */
"use client";

import { useState, useCallback, useMemo } from "react";
import {
  mockTemplates,
  type Template,
  type TemplateCategory,
  getTemplatesByCategory,
} from "@/lib/mockTemplates";
import { mockDocumentContent } from "@/lib/mockData";
import type { BrandContext } from "@/lib/ai/anthropic";

interface UseTemplateStudioOptions {
  initialCategory?: TemplateCategory;
}

interface GenerateTemplateParams {
  templateType: string;
  context: string;
}

interface UseTemplateStudioReturn {
  /** Current active category filter */
  activeCategory: TemplateCategory;
  /** Set the active category */
  setActiveCategory: (category: TemplateCategory) => void;
  /** Filtered templates based on active category */
  filteredTemplates: Template[];
  /** All templates */
  allTemplates: Template[];
  /** Generate a new template using AI */
  generateTemplate: (params: GenerateTemplateParams) => Promise<string>;
  /** Whether template generation is in progress */
  isGenerating: boolean;
  /** Error from template generation */
  generateError: string | null;
  /** Clear the generation error */
  clearError: () => void;
  /** Track template usage */
  trackUsage: (templateId: string) => void;
  /** Templates with updated usage counts */
  templates: Template[];
  /** Brand context for AI operations */
  brandContext: BrandContext;
}

/**
 * Hook for managing Template Studio functionality
 */
export function useTemplateStudio(
  options: UseTemplateStudioOptions = {}
): UseTemplateStudioReturn {
  const { initialCategory = "email" } = options;

  // State
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>(initialCategory);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [usageCounts, setUsageCounts] = useState<Record<string, number>>(() => {
    // Initialize from mock data
    const counts: Record<string, number> = {};
    mockTemplates.forEach((t) => {
      counts[t.id] = t.usageCount;
    });
    return counts;
  });

  // Build brand context from mock data
  const brandContext: BrandContext = useMemo(
    () => ({
      values: mockDocumentContent.values,
      tone: mockDocumentContent.tone,
      narrative: mockDocumentContent.narrative,
      visualCodes: mockDocumentContent["visual-codes"],
      governance: mockDocumentContent.governance,
    }),
    []
  );

  // Templates with current usage counts
  const templates = useMemo(() => {
    return mockTemplates.map((t) => ({
      ...t,
      usageCount: usageCounts[t.id] ?? t.usageCount,
    }));
  }, [usageCounts]);

  // Filtered templates
  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => t.category === activeCategory);
  }, [templates, activeCategory]);

  // Generate template using AI
  const generateTemplate = useCallback(
    async (params: GenerateTemplateParams): Promise<string> => {
      setIsGenerating(true);
      setGenerateError(null);

      try {
        const response = await fetch("/api/ai/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type: "template",
            templateType: params.templateType,
            content: params.context,
            brandContext,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to generate template");
        }

        const data = await response.json();
        return data.content;
      } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to generate template";
        setGenerateError(message);
        throw error;
      } finally {
        setIsGenerating(false);
      }
    },
    [brandContext]
  );

  // Clear error
  const clearError = useCallback(() => {
    setGenerateError(null);
  }, []);

  // Track template usage
  const trackUsage = useCallback((templateId: string) => {
    setUsageCounts((prev) => ({
      ...prev,
      [templateId]: (prev[templateId] ?? 0) + 1,
    }));
  }, []);

  return {
    activeCategory,
    setActiveCategory,
    filteredTemplates,
    allTemplates: templates,
    generateTemplate,
    isGenerating,
    generateError,
    clearError,
    trackUsage,
    templates,
    brandContext,
  };
}
