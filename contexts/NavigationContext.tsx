"use client";

/**
 * NavigationContext
 *
 * Provides navigation state and functions for the BrandOS shell.
 * Tracks current screen index (0-6) and syncs with URL routing.
 */
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import type { ScreenIndex, NavigationState, ScreenRoute } from "@/types";

/**
 * Screen route configuration
 * Maps screen indices to their paths and metadata
 */
export const SCREEN_ROUTES: ScreenRoute[] = [
  { index: 0, path: "/", title: "", showInDock: false },
  { index: 1, path: "/home", title: "Home", showInDock: true },
  { index: 2, path: "/intelligence", title: "Brand Intelligence", showInDock: true },
  { index: 3, path: "/translation", title: "Translation Layer", showInDock: true },
  { index: 4, path: "/apps", title: "Apps", showInDock: true },
  { index: 5, path: "/governance", title: "Governance", showInDock: true },
  { index: 6, path: "/insights", title: "Insights", showInDock: true },
];

/**
 * Screen titles array for quick lookup
 */
export const SCREEN_TITLES = SCREEN_ROUTES.map((route) => route.title);

/**
 * Navigation context value interface
 */
interface NavigationContextValue extends NavigationState {
  /** Navigate to a specific screen by index */
  goToScreen: (index: ScreenIndex) => void;
  /** Navigate to the next screen */
  goNext: () => void;
  /** Navigate to the previous screen */
  goPrevious: () => void;
  /** Get the current screen title */
  currentTitle: string;
  /** Get the current screen path */
  currentPath: string;
  /** Screen routes configuration */
  routes: ScreenRoute[];
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

/**
 * Map URL path to screen index
 */
function getScreenIndexFromPath(pathname: string): ScreenIndex {
  const route = SCREEN_ROUTES.find((r) => r.path === pathname);
  return (route?.index ?? 0) as ScreenIndex;
}

/**
 * NavigationProvider Component
 *
 * Wraps the application to provide navigation state and controls.
 * Syncs with Next.js router for URL-based navigation.
 */
export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Initialize state from URL
  const [state, setState] = useState<NavigationState>({
    currentScreen: getScreenIndexFromPath(pathname),
    isAnimating: false,
    direction: null,
  });

  // Sync state when URL changes (e.g., browser back/forward)
  useEffect(() => {
    const newIndex = getScreenIndexFromPath(pathname);
    if (newIndex !== state.currentScreen) {
      setState((prev) => ({
        ...prev,
        currentScreen: newIndex,
        direction: newIndex > prev.currentScreen ? "right" : "left",
      }));
    }
  }, [pathname, state.currentScreen]);

  /**
   * Navigate to a specific screen
   */
  const goToScreen = useCallback(
    (index: ScreenIndex) => {
      if (index < 0 || index > 6) return;
      if (index === state.currentScreen) return;

      const direction = index > state.currentScreen ? "right" : "left";
      const route = SCREEN_ROUTES[index];

      setState((prev) => ({
        ...prev,
        currentScreen: index,
        isAnimating: true,
        direction,
      }));

      // Update URL without scroll
      router.push(route.path, { scroll: false });

      // Reset animation state after transition
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          isAnimating: false,
          direction: null,
        }));
      }, 300);
    },
    [state.currentScreen, router]
  );

  /**
   * Navigate to the next screen
   */
  const goNext = useCallback(() => {
    if (state.currentScreen < 6) {
      goToScreen((state.currentScreen + 1) as ScreenIndex);
    }
  }, [state.currentScreen, goToScreen]);

  /**
   * Navigate to the previous screen
   */
  const goPrevious = useCallback(() => {
    if (state.currentScreen > 0) {
      goToScreen((state.currentScreen - 1) as ScreenIndex);
    }
  }, [state.currentScreen, goToScreen]);

  /**
   * Computed values
   */
  const currentTitle = SCREEN_TITLES[state.currentScreen];
  const currentPath = SCREEN_ROUTES[state.currentScreen].path;

  const value = useMemo<NavigationContextValue>(
    () => ({
      ...state,
      goToScreen,
      goNext,
      goPrevious,
      currentTitle,
      currentPath,
      routes: SCREEN_ROUTES,
    }),
    [state, goToScreen, goNext, goPrevious, currentTitle, currentPath]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

/**
 * useNavigation Hook
 *
 * Access navigation state and controls from any component.
 * Must be used within a NavigationProvider.
 */
export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
}
