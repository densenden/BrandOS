"use client";

/**
 * ChangelogContext
 *
 * Provides global changelog state management for tracking document changes
 * and updating the sidebar in real-time.
 */
import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import { mockChangelog } from "@/lib/mockData";
import type { ChangelogEntry } from "@/types";

interface ChangelogContextValue {
  /** Current changelog entries */
  changelog: ChangelogEntry[];
  /** Add a new changelog entry (prepends to list) */
  addEntry: (entry: ChangelogEntry) => void;
  /** Whether a new entry was just added (for animation) */
  hasNewEntry: boolean;
  /** Reset the new entry flag */
  resetNewEntryFlag: () => void;
}

const ChangelogContext = createContext<ChangelogContextValue | null>(null);

interface ChangelogProviderProps {
  children: React.ReactNode;
}

/**
 * ChangelogProvider - Provides changelog state to the application.
 */
export function ChangelogProvider({ children }: ChangelogProviderProps) {
  const [changelog, setChangelog] = useState<ChangelogEntry[]>(mockChangelog);
  const [hasNewEntry, setHasNewEntry] = useState(false);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Add a new entry to the changelog
   */
  const addEntry = useCallback((entry: ChangelogEntry) => {
    setChangelog((prev) => [entry, ...prev.slice(0, 4)]);
    setHasNewEntry(true);

    // Auto-reset flag after animation duration
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setHasNewEntry(false);
    }, 1000);
  }, []);

  /**
   * Reset the new entry flag manually
   */
  const resetNewEntryFlag = useCallback(() => {
    setHasNewEntry(false);
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
  }, []);

  const value: ChangelogContextValue = {
    changelog,
    addEntry,
    hasNewEntry,
    resetNewEntryFlag,
  };

  return (
    <ChangelogContext.Provider value={value}>
      {children}
    </ChangelogContext.Provider>
  );
}

/**
 * useChangelog - Hook to access changelog context.
 */
export function useChangelog(): ChangelogContextValue {
  const context = useContext(ChangelogContext);
  if (!context) {
    throw new Error("useChangelog must be used within a ChangelogProvider");
  }
  return context;
}
