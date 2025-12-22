"use client";

/**
 * useKeyboardNavigation Hook
 *
 * Provides keyboard navigation for horizontal screen navigation.
 * Left/Right arrow keys navigate between screens when appropriate.
 */
import { useEffect, useCallback } from "react";
import { useNavigation } from "@/contexts/NavigationContext";

interface KeyboardNavigationOptions {
  /** Whether keyboard navigation is enabled */
  enabled?: boolean;
  /** Whether a modal is currently open (disables navigation) */
  isModalOpen?: boolean;
}

/**
 * Check if the active element is an input that should receive arrow keys
 */
function isInputElement(element: Element | null): boolean {
  if (!element) return false;

  const tagName = element.tagName.toLowerCase();
  const inputTypes = ["input", "textarea", "select"];

  if (inputTypes.includes(tagName)) return true;

  // Check for contenteditable
  if (element.getAttribute("contenteditable") === "true") return true;

  // Check for elements with role indicating text input
  const role = element.getAttribute("role");
  if (role === "textbox" || role === "searchbox") return true;

  return false;
}

export function useKeyboardNavigation(
  options: KeyboardNavigationOptions = {}
): void {
  const { enabled = true, isModalOpen = false } = options;
  const { currentScreen, goNext, goPrevious } = useNavigation();

  /**
   * Handle keydown events for arrow key navigation
   */
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Skip if keyboard navigation is disabled
      if (!enabled) return;

      // Skip if a modal is open
      if (isModalOpen) return;

      // Skip if focused element is an input
      if (isInputElement(document.activeElement)) return;

      // Handle arrow keys
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          if (currentScreen > 0) {
            goPrevious();
          }
          break;

        case "ArrowRight":
          event.preventDefault();
          if (currentScreen < 6) {
            goNext();
          }
          break;

        default:
          // Do nothing for other keys
          break;
      }
    },
    [enabled, isModalOpen, currentScreen, goNext, goPrevious]
  );

  /**
   * Register and unregister keyboard event listener
   */
  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);
}
