"use client";

/**
 * NavigationShell Component
 *
 * Combines ScreenContainer, EdgeIndicators, and keyboard navigation
 * into a complete navigation system. This is the main component for
 * implementing horizontal screen navigation.
 */
import React from "react";
import { cn } from "@/lib/utils";
import { ScreenContainer } from "./ScreenContainer";
import { EdgeIndicators } from "./EdgeIndicators";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";

interface NavigationShellProps {
  /** Screen components to render */
  children: React.ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Whether a modal is currently open (disables keyboard navigation) */
  isModalOpen?: boolean;
}

export function NavigationShell({
  children,
  className,
  isModalOpen = false,
}: NavigationShellProps) {
  // Enable keyboard navigation
  useKeyboardNavigation({ isModalOpen });

  // Get swipe handlers
  const { swipeHandlers } = useSwipeNavigation();

  return (
    <div
      className={cn(
        "relative w-full h-full",
        "overflow-hidden",
        className
      )}
      {...swipeHandlers}
    >
      {/* Edge indicators for adjacent screens */}
      <EdgeIndicators />

      {/* Screen container with swipe gestures */}
      <ScreenContainer>{children}</ScreenContainer>
    </div>
  );
}
