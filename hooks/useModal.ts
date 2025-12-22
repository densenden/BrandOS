"use client";

/**
 * useModal Hook
 *
 * Manages modal open/close state, content type tracking,
 * and trigger element reference for focus restoration.
 */
import { useState, useCallback, useRef } from "react";

/** Supported modal content types for future editor implementations */
export type ModalContentType =
  | "document-editor"
  | "version-history"
  | "preview"
  | "settings"
  | string
  | null;

interface UseModalOptions {
  /** Initial open state */
  defaultOpen?: boolean;
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Initial content type */
  defaultContentType?: ModalContentType;
}

interface UseModalReturn {
  /** Whether the modal is currently open */
  isOpen: boolean;
  /** Current content type being displayed */
  contentType: ModalContentType;
  /** Reference to the trigger element for focus restoration */
  triggerRef: React.RefObject<HTMLElement | null>;
  /** Open the modal */
  open: () => void;
  /** Close the modal */
  close: () => void;
  /** Toggle the modal open/closed */
  toggle: () => void;
  /** Open the modal with a specific content type */
  openWithType: (type: ModalContentType) => void;
  /** Set the content type without changing open state */
  setContentType: (type: ModalContentType) => void;
  /** Set the trigger element reference */
  setTriggerRef: (element: HTMLElement | null) => void;
}

/**
 * Hook for managing modal state and behavior.
 *
 * @example
 * ```tsx
 * const modal = useModal();
 *
 * return (
 *   <>
 *     <button onClick={modal.open} ref={(el) => modal.setTriggerRef(el)}>
 *       Open Editor
 *     </button>
 *     <ModalEditor
 *       isOpen={modal.isOpen}
 *       onClose={modal.close}
 *       triggerRef={modal.triggerRef}
 *     >
 *       <EditorContent />
 *     </ModalEditor>
 *   </>
 * );
 * ```
 */
export function useModal(options: UseModalOptions = {}): UseModalReturn {
  const {
    defaultOpen = false,
    onOpenChange,
    defaultContentType = null,
  } = options;

  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [contentType, setContentTypeState] =
    useState<ModalContentType>(defaultContentType);
  const triggerRef = useRef<HTMLElement | null>(null);

  /**
   * Update open state and notify callback
   */
  const updateOpenState = useCallback(
    (open: boolean) => {
      setIsOpen(open);
      onOpenChange?.(open);
    },
    [onOpenChange]
  );

  /**
   * Open the modal
   */
  const open = useCallback(() => {
    updateOpenState(true);
  }, [updateOpenState]);

  /**
   * Close the modal and reset content type
   */
  const close = useCallback(() => {
    updateOpenState(false);
    setContentTypeState(null);
  }, [updateOpenState]);

  /**
   * Toggle the modal open/closed
   */
  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, open, close]);

  /**
   * Open the modal with a specific content type
   */
  const openWithType = useCallback(
    (type: ModalContentType) => {
      setContentTypeState(type);
      updateOpenState(true);
    },
    [updateOpenState]
  );

  /**
   * Set the content type without changing open state
   */
  const setContentType = useCallback((type: ModalContentType) => {
    setContentTypeState(type);
  }, []);

  /**
   * Set the trigger element reference for focus restoration
   */
  const setTriggerRef = useCallback((element: HTMLElement | null) => {
    triggerRef.current = element;
  }, []);

  return {
    isOpen,
    contentType,
    triggerRef,
    open,
    close,
    toggle,
    openWithType,
    setContentType,
    setTriggerRef,
  };
}
