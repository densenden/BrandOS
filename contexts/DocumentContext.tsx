"use client";

/**
 * DocumentContext
 *
 * Provides document state management for the Brand Intelligence editor.
 * Tracks current document, content changes, dirty state, and loading status.
 */
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import type { BrandDocument } from "@/types";
import { getDocumentById } from "@/lib/mockData";

/**
 * Pending draft data for restoration prompt
 */
export interface PendingDraft {
  content: string;
  lastSaved: Date;
}

/**
 * Document context state interface
 */
interface DocumentState {
  /** Currently loaded document */
  currentDocument: BrandDocument | null;
  /** Current editor content */
  content: string;
  /** Content at load time for dirty detection */
  originalContent: string;
  /** Whether content has been modified */
  isDirty: boolean;
  /** Whether document is currently loading */
  isLoading: boolean;
  /** Error message if any */
  error: string | null;
  /** Pending draft awaiting user decision */
  pendingDraft: PendingDraft | null;
}

/**
 * Document context value interface with actions
 */
interface DocumentContextValue extends DocumentState {
  /** Load a document by ID */
  loadDocument: (id: string) => void;
  /** Update the current content */
  updateContent: (content: string) => void;
  /** Reset content to original */
  resetContent: () => void;
  /** Set pending draft for restoration prompt */
  setPendingDraft: (draft: PendingDraft | null) => void;
  /** Set error state */
  setError: (error: string | null) => void;
  /** Clear current document */
  clearDocument: () => void;
}

const DocumentContext = createContext<DocumentContextValue | null>(null);

interface DocumentProviderProps {
  children: ReactNode;
}

/**
 * Initial state for document context
 */
const initialState: DocumentState = {
  currentDocument: null,
  content: "",
  originalContent: "",
  isDirty: false,
  isLoading: false,
  error: null,
  pendingDraft: null,
};

/**
 * DocumentProvider - Provides document state management.
 *
 * Wraps the application or document editor to provide document state.
 * Tracks current document, content changes, and dirty state.
 */
export function DocumentProvider({ children }: DocumentProviderProps) {
  const [state, setState] = useState<DocumentState>(initialState);

  /**
   * Load a document by ID from mock data
   */
  const loadDocument = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const document = getDocumentById(id);

      if (!document) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: `Document with ID "${id}" not found`,
        }));
        return;
      }

      // Check for existing draft in localStorage
      let pendingDraft: PendingDraft | null = null;
      if (typeof window !== "undefined") {
        const draftContent = localStorage.getItem(`brandos-draft-${id}`);
        const draftMetaStr = localStorage.getItem(`brandos-draft-meta-${id}`);

        if (draftContent && draftMetaStr) {
          try {
            const draftMeta = JSON.parse(draftMetaStr);
            pendingDraft = {
              content: draftContent,
              lastSaved: new Date(draftMeta.lastSaved),
            };
          } catch {
            // Invalid draft metadata, ignore
          }
        }
      }

      setState({
        currentDocument: document,
        content: document.content,
        originalContent: document.content,
        isDirty: false,
        isLoading: false,
        error: null,
        pendingDraft,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "Failed to load document",
      }));
    }
  }, []);

  /**
   * Update the current editor content
   */
  const updateContent = useCallback((content: string) => {
    setState((prev) => ({
      ...prev,
      content,
      isDirty: content !== prev.originalContent,
    }));
  }, []);

  /**
   * Reset content to the original loaded content
   */
  const resetContent = useCallback(() => {
    setState((prev) => ({
      ...prev,
      content: prev.originalContent,
      isDirty: false,
    }));
  }, []);

  /**
   * Set pending draft for restoration prompt
   */
  const setPendingDraft = useCallback((draft: PendingDraft | null) => {
    setState((prev) => ({
      ...prev,
      pendingDraft: draft,
    }));
  }, []);

  /**
   * Set error state
   */
  const setError = useCallback((error: string | null) => {
    setState((prev) => ({
      ...prev,
      error,
    }));
  }, []);

  /**
   * Clear current document and reset state
   */
  const clearDocument = useCallback(() => {
    setState(initialState);
  }, []);

  const value = useMemo<DocumentContextValue>(
    () => ({
      ...state,
      loadDocument,
      updateContent,
      resetContent,
      setPendingDraft,
      setError,
      clearDocument,
    }),
    [state, loadDocument, updateContent, resetContent, setPendingDraft, setError, clearDocument]
  );

  return (
    <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>
  );
}

/**
 * useDocumentContext - Access document state directly.
 *
 * @throws If used outside of DocumentProvider
 */
export function useDocumentContext(): DocumentContextValue {
  const context = useContext(DocumentContext);

  if (!context) {
    throw new Error("useDocumentContext must be used within a DocumentProvider");
  }

  return context;
}
