"use client";

/**
 * useDocument Hook
 *
 * Provides document operations including loading, editing, and localStorage draft management.
 * Wraps DocumentContext with convenience methods and auto-save functionality.
 */
import { useCallback, useEffect, useRef, useMemo } from "react";
import {
  useDocumentContext,
  type PendingDraft,
} from "@/contexts/DocumentContext";
import type { BrandDocument, DraftMetadata } from "@/types";

/** Default auto-save interval in milliseconds (30 seconds) */
const DEFAULT_AUTO_SAVE_INTERVAL = 30000;

interface UseDocumentOptions {
  /** Auto-save interval in milliseconds. Set to 0 to disable. */
  autoSaveInterval?: number;
  /** Whether to enable auto-save */
  enableAutoSave?: boolean;
}

interface UseDocumentReturn {
  /** Current document */
  document: BrandDocument | null;
  /** Current editor content */
  content: string;
  /** Original content at load time */
  originalContent: string;
  /** Whether content has been modified */
  isDirty: boolean;
  /** Whether document is loading */
  isLoading: boolean;
  /** Error message if any */
  error: string | null;
  /** Pending draft awaiting user decision */
  pendingDraft: PendingDraft | null;
  /** Load a document by ID */
  loadDocument: (id: string) => void;
  /** Update the current content */
  updateContent: (content: string) => void;
  /** Reset content to original */
  resetContent: () => void;
  /** Clear current document */
  clearDocument: () => void;
  /** Save current content as draft to localStorage */
  saveDraft: () => void;
  /** Restore draft from localStorage */
  restoreDraft: () => string | null;
  /** Clear draft from localStorage */
  clearDraft: () => void;
  /** Check if a draft exists for current document */
  hasDraft: () => boolean;
  /** Accept pending draft and apply to content */
  acceptDraft: () => void;
  /** Reject pending draft and clear it */
  rejectDraft: () => void;
}

/**
 * Hook for managing document state and localStorage draft persistence.
 *
 * @example
 * ```tsx
 * const {
 *   document,
 *   content,
 *   isDirty,
 *   loadDocument,
 *   updateContent,
 *   saveDraft,
 *   pendingDraft,
 *   acceptDraft,
 *   rejectDraft,
 * } = useDocument({ enableAutoSave: true });
 *
 * useEffect(() => {
 *   loadDocument('tone');
 * }, [loadDocument]);
 *
 * // Handle pending draft restoration
 * if (pendingDraft) {
 *   // Show prompt to user
 * }
 * ```
 */
export function useDocument(options: UseDocumentOptions = {}): UseDocumentReturn {
  const {
    autoSaveInterval = DEFAULT_AUTO_SAVE_INTERVAL,
    enableAutoSave = true,
  } = options;

  const context = useDocumentContext();
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastSaveTimeRef = useRef<Date | null>(null);

  const {
    currentDocument,
    content,
    originalContent,
    isDirty,
    isLoading,
    error,
    pendingDraft,
    loadDocument: contextLoadDocument,
    updateContent: contextUpdateContent,
    resetContent,
    setPendingDraft,
    setError,
    clearDocument,
  } = context;

  /**
   * Get the localStorage key for draft content
   */
  const getDraftKey = useCallback((documentId: string): string => {
    return `brandos-draft-${documentId}`;
  }, []);

  /**
   * Get the localStorage key for draft metadata
   */
  const getDraftMetaKey = useCallback((documentId: string): string => {
    return `brandos-draft-meta-${documentId}`;
  }, []);

  /**
   * Save current content as draft to localStorage
   */
  const saveDraft = useCallback(() => {
    if (!currentDocument || typeof window === "undefined") {
      return;
    }

    const draftKey = getDraftKey(currentDocument.id);
    const draftMetaKey = getDraftMetaKey(currentDocument.id);

    const metadata: DraftMetadata = {
      documentId: currentDocument.id,
      lastSaved: new Date(),
      hasChanges: isDirty,
    };

    try {
      localStorage.setItem(draftKey, content);
      localStorage.setItem(draftMetaKey, JSON.stringify(metadata));
      lastSaveTimeRef.current = new Date();
    } catch (err) {
      console.error("Failed to save draft to localStorage:", err);
    }
  }, [currentDocument, content, isDirty, getDraftKey, getDraftMetaKey]);

  /**
   * Restore draft content from localStorage
   */
  const restoreDraft = useCallback((): string | null => {
    if (!currentDocument || typeof window === "undefined") {
      return null;
    }

    const draftKey = getDraftKey(currentDocument.id);
    return localStorage.getItem(draftKey);
  }, [currentDocument, getDraftKey]);

  /**
   * Clear draft from localStorage
   */
  const clearDraft = useCallback(() => {
    if (!currentDocument || typeof window === "undefined") {
      return;
    }

    const draftKey = getDraftKey(currentDocument.id);
    const draftMetaKey = getDraftMetaKey(currentDocument.id);

    try {
      localStorage.removeItem(draftKey);
      localStorage.removeItem(draftMetaKey);
    } catch (err) {
      console.error("Failed to clear draft from localStorage:", err);
    }

    // Also clear pending draft state
    setPendingDraft(null);
  }, [currentDocument, getDraftKey, getDraftMetaKey, setPendingDraft]);

  /**
   * Check if a draft exists for current document
   */
  const hasDraft = useCallback((): boolean => {
    if (!currentDocument || typeof window === "undefined") {
      return false;
    }

    const draftKey = getDraftKey(currentDocument.id);
    return localStorage.getItem(draftKey) !== null;
  }, [currentDocument, getDraftKey]);

  /**
   * Accept pending draft and apply to content
   */
  const acceptDraft = useCallback(() => {
    if (pendingDraft) {
      contextUpdateContent(pendingDraft.content);
      setPendingDraft(null);
    }
  }, [pendingDraft, contextUpdateContent, setPendingDraft]);

  /**
   * Reject pending draft and clear it
   */
  const rejectDraft = useCallback(() => {
    clearDraft();
    setPendingDraft(null);
  }, [clearDraft, setPendingDraft]);

  /**
   * Auto-save effect - saves draft periodically when content is dirty
   */
  useEffect(() => {
    if (!enableAutoSave || autoSaveInterval <= 0 || !isDirty || !currentDocument) {
      return;
    }

    // Clear any existing timer
    if (autoSaveTimerRef.current) {
      clearInterval(autoSaveTimerRef.current);
    }

    // Set up new auto-save timer
    autoSaveTimerRef.current = setInterval(() => {
      if (isDirty) {
        saveDraft();
      }
    }, autoSaveInterval);

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
    };
  }, [enableAutoSave, autoSaveInterval, isDirty, currentDocument, saveDraft]);

  /**
   * Cleanup effect - save draft on unmount if dirty
   */
  useEffect(() => {
    return () => {
      // Note: This runs on unmount
      // We can't access the latest state here reliably in strict mode,
      // so the auto-save timer handles periodic saves
    };
  }, []);

  // Memoize the return value to prevent unnecessary re-renders
  return useMemo(
    () => ({
      document: currentDocument,
      content,
      originalContent,
      isDirty,
      isLoading,
      error,
      pendingDraft,
      loadDocument: contextLoadDocument,
      updateContent: contextUpdateContent,
      resetContent,
      clearDocument,
      saveDraft,
      restoreDraft,
      clearDraft,
      hasDraft,
      acceptDraft,
      rejectDraft,
    }),
    [
      currentDocument,
      content,
      originalContent,
      isDirty,
      isLoading,
      error,
      pendingDraft,
      contextLoadDocument,
      contextUpdateContent,
      resetContent,
      clearDocument,
      saveDraft,
      restoreDraft,
      clearDraft,
      hasDraft,
      acceptDraft,
      rejectDraft,
    ]
  );
}
