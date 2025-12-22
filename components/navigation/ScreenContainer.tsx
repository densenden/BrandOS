"use client";

/**
 * ScreenContainer Component
 *
 * Wraps all screens in a horizontal layout with swipe gesture support.
 * Uses Framer Motion for drag gestures and snap-to-screen physics.
 */
import React, { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, PanInfo } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import { useNavigation } from "@/contexts/NavigationContext";
import type { ScreenIndex } from "@/types";

interface ScreenContainerProps {
  /** Screen components to render */
  children: React.ReactNode;
  /** Additional CSS classes */
  className?: string;
}

/** Minimum drag distance in pixels to trigger screen transition */
const DRAG_THRESHOLD = 50;

/** Minimum velocity to trigger screen transition */
const VELOCITY_THRESHOLD = 500;

/** Drag elasticity at edges (0 = no elasticity, 1 = full elasticity) */
const DRAG_ELASTIC = 0.1;

export function ScreenContainer({ children, className }: ScreenContainerProps) {
  const { currentScreen, goNext, goPrevious } = useNavigation();
  const containerRef = useRef<HTMLDivElement>(null);

  // Motion values for smooth dragging
  const x = useMotionValue(0);
  const springX = useSpring(x, springs.smooth);

  /**
   * Handle drag end event
   * Determines if drag was sufficient to trigger navigation
   */
  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const { offset, velocity } = info;
      const swipe = Math.abs(offset.x);
      const swipeVelocity = Math.abs(velocity.x);

      // Check if drag distance or velocity exceeds thresholds
      const shouldNavigate =
        swipe > DRAG_THRESHOLD || swipeVelocity > VELOCITY_THRESHOLD;

      if (shouldNavigate) {
        // Negative offset = swiped left = go to next screen
        if (offset.x < 0) {
          goNext();
        } else {
          goPrevious();
        }
      }

      // Reset position (spring will animate back)
      x.set(0);
    },
    [goNext, goPrevious, x]
  );

  /**
   * Calculate drag constraints based on current screen position
   * Allows minimal drag at edges for rubber-band effect
   */
  const getDragConstraints = useCallback(() => {
    const canGoLeft = currentScreen > 0;
    const canGoRight = currentScreen < 6;

    return {
      left: canGoRight ? -window.innerWidth : -50,
      right: canGoLeft ? window.innerWidth : 50,
    };
  }, [currentScreen]);

  return (
    <motion.div
      ref={containerRef}
      data-testid="screen-container"
      className={cn(
        "relative w-full h-full",
        "overflow-hidden",
        "touch-pan-y", // Allow vertical scrolling within screens
        className
      )}
      drag="x"
      dragConstraints={getDragConstraints()}
      dragElastic={DRAG_ELASTIC}
      onDragEnd={handleDragEnd}
      style={{ x: springX }}
    >
      {/* Screen wrapper for horizontal layout */}
      <div
        className={cn(
          "relative w-full h-full",
          "flex items-stretch"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
