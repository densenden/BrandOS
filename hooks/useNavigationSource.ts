"use client";

/**
 * useNavigationSource Hook
 *
 * Tracks navigation source (e.g., "impact-graph") via URL params
 * and session storage for back navigation context.
 */
import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";

const SESSION_KEY = "brandos-nav-source";

interface NavigationSource {
  from: string;
  timestamp: number;
}

interface UseNavigationSourceResult {
  /** The navigation source (e.g., "impact-graph") */
  source: string | null;
  /** Whether the user came from the impact graph */
  isFromImpactGraph: boolean;
  /** Clear the navigation source */
  clearSource: () => void;
  /** Get back navigation URL */
  getBackUrl: (editedFile?: string) => string;
}

/**
 * Hook that manages navigation source context
 */
export function useNavigationSource(): UseNavigationSourceResult {
  const searchParams = useSearchParams();
  const [source, setSource] = useState<string | null>(null);

  // Read source from URL param or session storage on mount
  useEffect(() => {
    const fromParam = searchParams.get("from");

    if (fromParam) {
      // Store in session and state
      const sourceData: NavigationSource = {
        from: fromParam,
        timestamp: Date.now(),
      };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sourceData));
      setSource(fromParam);
    } else {
      // Try to restore from session storage
      try {
        const stored = sessionStorage.getItem(SESSION_KEY);
        if (stored) {
          const sourceData: NavigationSource = JSON.parse(stored);
          // Only use if less than 5 minutes old
          if (Date.now() - sourceData.timestamp < 5 * 60 * 1000) {
            setSource(sourceData.from);
          } else {
            sessionStorage.removeItem(SESSION_KEY);
          }
        }
      } catch {
        // Ignore parse errors
      }
    }
  }, [searchParams]);

  const clearSource = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setSource(null);
  }, []);

  const getBackUrl = useCallback(
    (editedFile?: string) => {
      if (source === "impact-graph") {
        const params = editedFile ? `?edited=${encodeURIComponent(editedFile)}` : "";
        return `/translation${params}`;
      }
      return "/intelligence";
    },
    [source]
  );

  return {
    source,
    isFromImpactGraph: source === "impact-graph",
    clearSource,
    getBackUrl,
  };
}
