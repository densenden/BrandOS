"use client";

/**
 * Screen Component
 *
 * Wrapper for individual screens in the horizontal navigation system.
 * Applies transition styles based on active state and provides
 * content area with proper padding and safe area insets.
 */
import React, { useMemo } from "react";
import { motion, type TargetAndTransition } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import { useNavigation } from "@/contexts/NavigationContext";
import type { ScreenIndex } from "@/types";

interface ScreenProps {
  /** Screen index (0-6) */
  index: ScreenIndex;
  /** Screen content */
  children: React.ReactNode;
  /** Screen title for accessibility */
  title: string;
  /** Additional CSS classes */
  className?: string;
  /** Whether to apply padding (default: true) */
  withPadding?: boolean;
}

/**
 * Screen animation states (without transition property for initial/animate compatibility)
 */
const screenAnimations: Record<string, TargetAndTransition> = {
  active: {
    scale: 1.02,
    opacity: 1,
    zIndex: 10,
  },
  adjacent: {
    scale: 0.98,
    opacity: 0.7,
    zIndex: 5,
  },
  far: {
    scale: 0.95,
    opacity: 0.5,
    zIndex: 1,
  },
};

/**
 * Determine screen state based on distance from active screen
 */
function getScreenState(
  screenIndex: ScreenIndex,
  currentScreen: ScreenIndex
): "active" | "adjacent" | "far" {
  const distance = Math.abs(screenIndex - currentScreen);

  if (distance === 0) return "active";
  if (distance === 1) return "adjacent";
  return "far";
}

export function Screen({
  index,
  children,
  title,
  className,
  withPadding = true,
}: ScreenProps) {
  const { currentScreen } = useNavigation();

  /**
   * Calculate screen state based on current navigation position
   */
  const screenState = useMemo(
    () => getScreenState(index, currentScreen),
    [index, currentScreen]
  );

  /**
   * Determine if this screen should be visible
   * Only render screens within 2 positions of current for performance
   */
  const isVisible = useMemo(() => {
    const distance = Math.abs(index - currentScreen);
    return distance <= 2;
  }, [index, currentScreen]);

  /**
   * Get animation state based on screen state
   */
  const animationState = useMemo(() => {
    return screenAnimations[screenState] || screenAnimations.far;
  }, [screenState]);

  // Don't render far screens for performance
  if (!isVisible) {
    return null;
  }

  return (
    <motion.section
      data-testid={`screen-${index}`}
      data-state={screenState}
      data-screen-index={index}
      role="region"
      aria-label={title}
      aria-hidden={screenState !== "active"}
      initial={screenAnimations.far}
      animate={animationState}
      transition={springs.smooth}
      className={cn(
        // Base layout
        "absolute inset-0",
        "w-full h-full",
        "overflow-y-auto overflow-x-hidden",
        // Background
        "bg-background",
        // Padding with safe areas
        withPadding && [
          "px-4 py-6",
          "md:px-8 md:py-8",
          "lg:px-12 lg:py-10",
          // Safe area insets
          "pt-[calc(env(safe-area-inset-top)+1.5rem)]",
          "pb-[calc(env(safe-area-inset-bottom)+1.5rem)]",
          "pl-[calc(env(safe-area-inset-left)+1rem)]",
          "pr-[calc(env(safe-area-inset-right)+1rem)]",
        ],
        // Pointer events based on state
        screenState === "active" ? "pointer-events-auto" : "pointer-events-none",
        className
      )}
      style={{
        // Apply transform origin for scale effect
        transformOrigin: "center center",
      }}
    >
      {children}
    </motion.section>
  );
}
