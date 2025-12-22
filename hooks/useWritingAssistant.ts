"use client";

/**
 * useWritingAssistant Hook
 *
 * Manages state and API calls for the Brand-Safe Writing app.
 * Handles content improvement and brand alignment checking.
 */

import { useState, useCallback } from "react";
import { useBrandContext } from "@/contexts/BrandContext";

/**
 * Suggestion from brand alignment check
 */
export interface WritingSuggestion {
  id: string;
  text: string;
  category: "tone" | "clarity" | "brand";
}

/**
 * Alignment result from AI check
 */
export interface AlignmentResult {
  score: number;
  suggestions: string[];
}

/**
 * Writing assistant state and methods
 */
export interface WritingAssistantState {
  /** Original user input */
  content: string;
  /** AI-improved content */
  improvedContent: string;
  /** Brand alignment score (0-100) */
  alignmentScore: number | null;
  /** Improvement suggestions */
  suggestions: WritingSuggestion[];
  /** Whether AI is processing */
  isLoading: boolean;
  /** Error message if any */
  error: string | null;
  /** Set the input content */
  setContent: (content: string) => void;
  /** Trigger content improvement */
  improveContent: () => Promise<void>;
  /** Apply improved content to input */
  applyChanges: () => void;
  /** Clear all state */
  clearAll: () => void;
}

/**
 * Parse suggestions from API response
 */
function parseSuggestions(suggestions: string[]): WritingSuggestion[] {
  return suggestions.map((text, index) => {
    // Categorize suggestion based on keywords
    let category: "tone" | "clarity" | "brand" = "brand";
    const lowerText = text.toLowerCase();

    if (lowerText.includes("tone") || lowerText.includes("voice") || lowerText.includes("style")) {
      category = "tone";
    } else if (
      lowerText.includes("clear") ||
      lowerText.includes("concise") ||
      lowerText.includes("simplify") ||
      lowerText.includes("readable")
    ) {
      category = "clarity";
    }

    return {
      id: `suggestion-${index}-${Date.now()}`,
      text,
      category,
    };
  });
}

/**
 * useWritingAssistant Hook
 *
 * Provides content improvement and alignment checking functionality.
 */
export function useWritingAssistant(): WritingAssistantState {
  const { brandContext } = useBrandContext();

  const [content, setContent] = useState("");
  const [improvedContent, setImprovedContent] = useState("");
  const [alignmentScore, setAlignmentScore] = useState<number | null>(null);
  const [suggestions, setSuggestions] = useState<WritingSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Improve content using AI
   * Makes parallel calls for content improvement and alignment check
   */
  const improveContent = useCallback(async () => {
    if (!content.trim()) {
      setError("Please enter some content to improve");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Make parallel API calls
      const [improveResponse, alignmentResponse] = await Promise.all([
        fetch("/api/ai/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "brand-safe",
            content,
            brandContext,
          }),
        }),
        fetch("/api/ai/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "alignment",
            content,
            brandContext,
          }),
        }),
      ]);

      // Handle improve response
      if (!improveResponse.ok) {
        const errorData = await improveResponse.json();
        throw new Error(errorData.error || "Failed to improve content");
      }
      const improveData = await improveResponse.json();
      setImprovedContent(improveData.content || "");

      // Handle alignment response
      if (alignmentResponse.ok) {
        const alignmentData: AlignmentResult = await alignmentResponse.json();
        setAlignmentScore(alignmentData.score);
        setSuggestions(parseSuggestions(alignmentData.suggestions || []));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to process content";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [content, brandContext]);

  /**
   * Apply improved content back to input
   */
  const applyChanges = useCallback(() => {
    if (improvedContent) {
      setContent(improvedContent);
      setImprovedContent("");
      setAlignmentScore(null);
      setSuggestions([]);
    }
  }, [improvedContent]);

  /**
   * Clear all state
   */
  const clearAll = useCallback(() => {
    setContent("");
    setImprovedContent("");
    setAlignmentScore(null);
    setSuggestions([]);
    setError(null);
  }, []);

  return {
    content,
    improvedContent,
    alignmentScore,
    suggestions,
    isLoading,
    error,
    setContent,
    improveContent,
    applyChanges,
    clearAll,
  };
}
