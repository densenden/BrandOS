"use client";

/**
 * useHashNavigation Hook
 *
 * Detects URL hash on mount, scrolls to target element,
 * and triggers highlight callback.
 */
import { useEffect, useCallback } from "react";

interface UseHashNavigationOptions {
  /** Callback when element is found and scrolled to */
  onHighlight?: (id: string) => void;
  /** Whether to remove hash after scrolling */
  clearHash?: boolean;
  /** Scroll behavior */
  scrollBehavior?: ScrollBehavior;
  /** Scroll block position */
  scrollBlock?: ScrollLogicalPosition;
}

/**
 * Hook that handles URL hash navigation with scroll and highlight
 */
export function useHashNavigation({
  onHighlight,
  clearHash = true,
  scrollBehavior = "smooth",
  scrollBlock = "center",
}: UseHashNavigationOptions = {}) {
  const scrollToHash = useCallback(() => {
    if (typeof window === "undefined") return;

    const hash = window.location.hash.slice(1);
    if (!hash) return;

    // Small delay to ensure DOM is ready
    requestAnimationFrame(() => {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({
          behavior: scrollBehavior,
          block: scrollBlock,
        });
        onHighlight?.(hash);

        if (clearHash) {
          // Clear hash without triggering navigation
          window.history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
          );
        }
      }
    });
  }, [onHighlight, clearHash, scrollBehavior, scrollBlock]);

  useEffect(() => {
    scrollToHash();
  }, [scrollToHash]);

  return { scrollToHash };
}
