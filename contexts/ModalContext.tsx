"use client";

/**
 * ModalContext
 *
 * Provides global modal state across the application.
 * Used to track when any modal is open (for disabling keyboard navigation, etc.)
 */
import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface ModalContextValue {
  /** Whether any modal is currently open */
  isAnyModalOpen: boolean;
  /** Number of currently open modals (for stacking) */
  openModalCount: number;
  /** Register a modal as open */
  registerOpenModal: () => void;
  /** Register a modal as closed */
  registerClosedModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

interface ModalProviderProps {
  children: ReactNode;
}

/**
 * ModalProvider - Provides global modal state tracking.
 *
 * Wrap your application with this provider to enable modal state
 * tracking across components. This is used by keyboard navigation
 * to disable arrow key navigation when a modal is open.
 */
export function ModalProvider({ children }: ModalProviderProps) {
  const [openModalCount, setOpenModalCount] = useState(0);

  const registerOpenModal = useCallback(() => {
    setOpenModalCount((count) => count + 1);
  }, []);

  const registerClosedModal = useCallback(() => {
    setOpenModalCount((count) => Math.max(0, count - 1));
  }, []);

  const value: ModalContextValue = {
    isAnyModalOpen: openModalCount > 0,
    openModalCount,
    registerOpenModal,
    registerClosedModal,
  };

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

/**
 * useModalContext - Access global modal state.
 *
 * @throws If used outside of ModalProvider
 */
export function useModalContext(): ModalContextValue {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }

  return context;
}

/**
 * useIsAnyModalOpen - Check if any modal is currently open.
 *
 * Safe to use without ModalProvider - returns false if provider is missing.
 */
export function useIsAnyModalOpen(): boolean {
  const context = useContext(ModalContext);
  return context?.isAnyModalOpen ?? false;
}
