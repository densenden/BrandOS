"use client";

/**
 * useSidebar Hook
 *
 * Manages the right sidebar open/close state with localStorage persistence
 * and responsive behavior (auto-close on mobile).
 */
import { useState, useCallback, useEffect } from "react";

const SIDEBAR_STORAGE_KEY = "brandos-sidebar-open";
const MOBILE_BREAKPOINT = 768;

interface UseSidebarReturn {
  /** Whether the sidebar is currently open */
  isOpen: boolean;
  /** Toggle sidebar open/close state */
  toggle: () => void;
  /** Open the sidebar */
  open: () => void;
  /** Close the sidebar */
  close: () => void;
  /** Whether the current viewport is mobile */
  isMobile: boolean;
}

/**
 * Check if code is running in browser
 */
function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * Get stored sidebar preference
 */
function getStoredPreference(): boolean {
  if (!isBrowser()) return false;
  try {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    return stored === "true";
  } catch {
    return false;
  }
}

/**
 * Store sidebar preference
 */
function storePreference(isOpen: boolean): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(isOpen));
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
}

/**
 * Check if viewport is mobile size
 */
function checkIsMobile(): boolean {
  if (!isBrowser()) return false;
  return window.innerWidth < MOBILE_BREAKPOINT;
}

export function useSidebar(): UseSidebarReturn {
  // Initialize with stored preference, but default to closed on mobile
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (!isBrowser()) return false;
    const isMobile = checkIsMobile();
    if (isMobile) return false;
    return getStoredPreference();
  });

  const [isMobile, setIsMobile] = useState<boolean>(() => checkIsMobile());

  /**
   * Handle viewport resize
   * Auto-close sidebar when resizing to mobile
   */
  useEffect(() => {
    if (!isBrowser()) return;

    const handleResize = () => {
      const mobile = checkIsMobile();
      setIsMobile(mobile);

      // Auto-close when resizing to mobile
      if (mobile && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  /**
   * Toggle sidebar state
   */
  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      storePreference(next);
      return next;
    });
  }, []);

  /**
   * Open sidebar
   */
  const open = useCallback(() => {
    setIsOpen(true);
    storePreference(true);
  }, []);

  /**
   * Close sidebar
   */
  const close = useCallback(() => {
    setIsOpen(false);
    storePreference(false);
  }, []);

  return {
    isOpen,
    toggle,
    open,
    close,
    isMobile,
  };
}
