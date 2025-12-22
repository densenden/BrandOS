"use client";

/**
 * useSwipeNavigation Hook
 *
 * Provides swipe gesture detection and navigation functions for
 * horizontal screen navigation. Supports touch, mouse drag, and
 * trackpad horizontal scroll.
 */
import { useCallback, useRef, useMemo } from "react";
import type { PanInfo } from "framer-motion";
import { useNavigation } from "@/contexts/NavigationContext";

/** Minimum drag distance in pixels to trigger screen transition */
const DRAG_THRESHOLD = 50;

/** Minimum velocity (px/s) to trigger screen transition */
const VELOCITY_THRESHOLD = 500;

/** Minimum wheel delta to trigger screen transition */
const WHEEL_THRESHOLD = 100;

interface SwipeNavigationResult {
  /** Handlers to spread on swipeable element */
  swipeHandlers: {
    onWheel: (event: React.WheelEvent) => void;
  };
  /** Handler for Framer Motion drag end */
  onDragEnd: (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => void;
  /** Navigate to next screen */
  goNext: () => void;
  /** Navigate to previous screen */
  goPrevious: () => void;
  /** Can navigate to next screen */
  canGoNext: boolean;
  /** Can navigate to previous screen */
  canGoPrevious: boolean;
  /** Current screen index */
  currentScreen: number;
}

export function useSwipeNavigation(): SwipeNavigationResult {
  const { currentScreen, goNext, goPrevious } = useNavigation();

  // Accumulated wheel delta for trackpad scroll
  const wheelDeltaRef = useRef(0);
  const wheelTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * Check if navigation to next screen is possible
   */
  const canGoNext = currentScreen < 6;

  /**
   * Check if navigation to previous screen is possible
   */
  const canGoPrevious = currentScreen > 0;

  /**
   * Handle wheel event for trackpad horizontal scroll
   */
  const handleWheel = useCallback(
    (event: React.WheelEvent) => {
      // Only handle horizontal scroll (deltaX) or shift+vertical scroll
      const delta = event.deltaX !== 0 ? event.deltaX : event.shiftKey ? event.deltaY : 0;

      if (delta === 0) return;

      // Accumulate delta
      wheelDeltaRef.current += delta;

      // Clear existing timeout
      if (wheelTimeoutRef.current) {
        clearTimeout(wheelTimeoutRef.current);
      }

      // Check if accumulated delta exceeds threshold
      if (Math.abs(wheelDeltaRef.current) > WHEEL_THRESHOLD) {
        if (wheelDeltaRef.current > 0 && canGoNext) {
          goNext();
        } else if (wheelDeltaRef.current < 0 && canGoPrevious) {
          goPrevious();
        }
        wheelDeltaRef.current = 0;
      }

      // Reset accumulated delta after a pause
      wheelTimeoutRef.current = setTimeout(() => {
        wheelDeltaRef.current = 0;
      }, 150);
    },
    [canGoNext, canGoPrevious, goNext, goPrevious]
  );

  /**
   * Handle Framer Motion drag end
   * Determines if drag was sufficient to trigger navigation
   */
  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const { offset, velocity } = info;
      const swipeDistance = Math.abs(offset.x);
      const swipeVelocity = Math.abs(velocity.x);

      // Check if drag distance or velocity exceeds thresholds
      const shouldNavigate =
        swipeDistance > DRAG_THRESHOLD || swipeVelocity > VELOCITY_THRESHOLD;

      if (!shouldNavigate) return;

      // Negative offset = swiped left = go to next screen
      if (offset.x < 0 && canGoNext) {
        goNext();
      } else if (offset.x > 0 && canGoPrevious) {
        goPrevious();
      }
    },
    [canGoNext, canGoPrevious, goNext, goPrevious]
  );

  /**
   * Memoized swipe handlers
   */
  const swipeHandlers = useMemo(
    () => ({
      onWheel: handleWheel,
    }),
    [handleWheel]
  );

  return {
    swipeHandlers,
    onDragEnd: handleDragEnd,
    goNext,
    goPrevious,
    canGoNext,
    canGoPrevious,
    currentScreen,
  };
}
