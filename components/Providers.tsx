"use client";

/**
 * Providers Component
 *
 * Wraps the application with all necessary context providers.
 * This is a client component that aggregates all providers in the correct order.
 */
import { type ReactNode } from "react";
import { NavigationProvider } from "@/contexts/NavigationContext";
import { ModalProvider, useIsAnyModalOpen } from "@/contexts/ModalContext";
import { ChangelogProvider } from "@/contexts/ChangelogContext";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";

interface ProvidersProps {
  children: ReactNode;
}

/**
 * KeyboardNavigationHandler - Enables keyboard navigation at app level
 */
function KeyboardNavigationHandler({ children }: { children: ReactNode }) {
  const isModalOpen = useIsAnyModalOpen();
  useKeyboardNavigation({ isModalOpen });
  return <>{children}</>;
}

/**
 * Providers - Root provider wrapper for the application.
 *
 * Provider order (innermost to outermost):
 * 1. ChangelogProvider - Changelog state for sidebar
 * 2. ModalProvider - Modal state tracking
 * 3. NavigationProvider - Screen navigation state
 * 4. KeyboardNavigationHandler - Keyboard nav (needs both contexts)
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <NavigationProvider>
      <ModalProvider>
        <ChangelogProvider>
          <KeyboardNavigationHandler>{children}</KeyboardNavigationHandler>
        </ChangelogProvider>
      </ModalProvider>
    </NavigationProvider>
  );
}
