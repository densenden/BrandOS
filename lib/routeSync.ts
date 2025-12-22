/**
 * Route Sync Utilities
 *
 * Utilities for synchronizing screen indices with URL routes.
 * Maps screen indices to their corresponding paths and vice versa.
 */
import type { ScreenIndex } from "@/types";

/**
 * Route configuration mapping screen indices to paths
 */
export const SCREEN_ROUTES: Array<{
  index: ScreenIndex;
  path: string;
  title: string;
}> = [
  { index: 0, path: "/", title: "" },
  { index: 1, path: "/home", title: "Home" },
  { index: 2, path: "/intelligence", title: "Brand Intelligence" },
  { index: 3, path: "/translation", title: "Translation Layer" },
  { index: 4, path: "/apps", title: "Apps" },
  { index: 5, path: "/governance", title: "Governance" },
  { index: 6, path: "/insights", title: "Insights" },
];

/**
 * Get screen index from URL pathname
 *
 * @param pathname - Current URL pathname
 * @returns Screen index (0-6), defaults to 0 if not found
 */
export function getScreenIndexFromPath(pathname: string): ScreenIndex {
  const route = SCREEN_ROUTES.find((r) => r.path === pathname);
  return (route?.index ?? 0) as ScreenIndex;
}

/**
 * Get URL path from screen index
 *
 * @param index - Screen index (0-6)
 * @returns URL path for the screen
 */
export function getPathFromScreenIndex(index: ScreenIndex): string {
  const route = SCREEN_ROUTES.find((r) => r.index === index);
  return route?.path ?? "/";
}

/**
 * Get screen title from screen index
 *
 * @param index - Screen index (0-6)
 * @returns Screen title
 */
export function getScreenTitle(index: ScreenIndex): string {
  const route = SCREEN_ROUTES.find((r) => r.index === index);
  return route?.title ?? "";
}

/**
 * Check if a path is a valid screen path
 *
 * @param pathname - URL pathname to check
 * @returns True if the path corresponds to a screen
 */
export function isValidScreenPath(pathname: string): boolean {
  return SCREEN_ROUTES.some((r) => r.path === pathname);
}

/**
 * Get navigation direction between two screens
 *
 * @param fromIndex - Starting screen index
 * @param toIndex - Destination screen index
 * @returns Navigation direction ('left' | 'right' | null)
 */
export function getNavigationDirection(
  fromIndex: ScreenIndex,
  toIndex: ScreenIndex
): "left" | "right" | null {
  if (fromIndex === toIndex) return null;
  return toIndex > fromIndex ? "right" : "left";
}

/**
 * Check if navigation is possible in a given direction
 *
 * @param currentIndex - Current screen index
 * @param direction - Direction to check ('next' | 'previous')
 * @returns True if navigation is possible
 */
export function canNavigate(
  currentIndex: ScreenIndex,
  direction: "next" | "previous"
): boolean {
  if (direction === "next") {
    return currentIndex < 6;
  }
  return currentIndex > 0;
}

/**
 * Get adjacent screen indices
 *
 * @param currentIndex - Current screen index
 * @returns Object with previous and next indices (or null if at edge)
 */
export function getAdjacentScreens(currentIndex: ScreenIndex): {
  previous: ScreenIndex | null;
  next: ScreenIndex | null;
} {
  return {
    previous: currentIndex > 0 ? ((currentIndex - 1) as ScreenIndex) : null,
    next: currentIndex < 6 ? ((currentIndex + 1) as ScreenIndex) : null,
  };
}

/**
 * Build a router push options object for screen navigation
 *
 * @param path - Target path
 * @returns Router options with scroll disabled
 */
export function buildRouterOptions(path: string): { scroll: boolean } {
  return { scroll: false };
}
