"use client";

/**
 * BrandContext
 *
 * Provides brand intelligence data to all app routes under /apps/*.
 * Fetches brand documents on mount and provides them to AI calls.
 */
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { mockDocumentContent } from "@/lib/mockData";
import type { BrandContext as BrandContextType } from "@/lib/ai/anthropic";

/**
 * Sync status for the brand context
 */
export type SyncStatus = "synced" | "syncing" | "error";

/**
 * Brand context state interface
 */
interface BrandContextState {
  /** Brand context data for AI calls */
  brandContext: BrandContextType;
  /** Whether brand data is currently loading */
  isLoading: boolean;
  /** Error if fetch failed */
  error: Error | null;
  /** Current sync status */
  syncStatus: SyncStatus;
  /** Last successful sync timestamp */
  lastSync: Date | null;
  /** Manually trigger a refetch */
  refetch: () => Promise<void>;
}

const BrandContextContext = createContext<BrandContextState | null>(null);

/**
 * Build BrandContext from mock document content
 */
function buildBrandContext(): BrandContextType {
  return {
    values: mockDocumentContent.values || "",
    tone: mockDocumentContent.tone || "",
    narrative: mockDocumentContent.narrative || "",
    visualCodes: mockDocumentContent["visual-codes"] || "",
    governance: mockDocumentContent.governance || "",
  };
}

/**
 * BrandContextProvider Component
 *
 * Wraps app routes to provide brand intelligence data.
 */
export function BrandContextProvider({ children }: { children: ReactNode }) {
  const [brandContext, setBrandContext] = useState<BrandContextType>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("syncing");
  const [lastSync, setLastSync] = useState<Date | null>(null);

  /**
   * Fetch brand context data
   */
  const fetchBrandContext = useCallback(async () => {
    setIsLoading(true);
    setSyncStatus("syncing");
    setError(null);

    try {
      // Simulate async fetch (in real app, this would be an API call)
      await new Promise((resolve) => setTimeout(resolve, 300));

      const context = buildBrandContext();
      setBrandContext(context);
      setSyncStatus("synced");
      setLastSync(new Date());
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Failed to fetch brand context");
      setError(error);
      setSyncStatus("error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Refetch brand context
   */
  const refetch = useCallback(async () => {
    await fetchBrandContext();
  }, [fetchBrandContext]);

  // Fetch on mount
  useEffect(() => {
    fetchBrandContext();
  }, [fetchBrandContext]);

  const value = useMemo<BrandContextState>(
    () => ({
      brandContext,
      isLoading,
      error,
      syncStatus,
      lastSync,
      refetch,
    }),
    [brandContext, isLoading, error, syncStatus, lastSync, refetch]
  );

  return (
    <BrandContextContext.Provider value={value}>
      {children}
    </BrandContextContext.Provider>
  );
}

/**
 * useBrandContext Hook
 *
 * Access brand context from any component within BrandContextProvider.
 */
export function useBrandContext(): BrandContextState {
  const context = useContext(BrandContextContext);
  if (!context) {
    throw new Error("useBrandContext must be used within a BrandContextProvider");
  }
  return context;
}
