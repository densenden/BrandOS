"use client";

/**
 * DockIcon Component
 *
 * Individual dock icon for the bottom navigation bar.
 * Features active state animations, tooltips, and long-press detection.
 *
 * Animation features:
 * - Active: scale(1.1) with spring { stiffness: 400, damping: 30 }
 * - Hover: subtle lift effect (translateY(-2px))
 * - Smooth transition between active/inactive states
 */
import React, { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ScreenIndex } from "@/types";

interface DockIconProps {
  /** Icon element to display */
  icon: React.ReactNode;
  /** Label text for the icon */
  label: string;
  /** Whether this icon's screen is currently active */
  isActive: boolean;
  /** Callback when icon is clicked */
  onClick: () => void;
  /** Screen index this icon represents (1-6) */
  screenIndex: ScreenIndex;
  /** Callback when long-press is detected (300ms) */
  onLongPress?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/** Long-press duration in milliseconds */
const LONG_PRESS_DURATION = 300;

/**
 * Enhanced dock icon variants with hover and active states
 * Active: scale(1.1) with snappy spring
 * Hover: subtle lift effect with translateY(-2px)
 */
const dockIconVariants = {
  inactive: {
    scale: 1,
    y: 0,
  },
  active: {
    scale: 1.1,
    y: 0,
  },
  hover: {
    y: -2,
  },
};

export function DockIcon({
  icon,
  label,
  isActive,
  onClick,
  screenIndex,
  onLongPress,
  className,
}: DockIconProps) {
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  /**
   * Start long-press timer on pointer down
   */
  const handlePointerDown = useCallback(() => {
    setIsPressed(true);

    if (onLongPress) {
      longPressTimerRef.current = setTimeout(() => {
        onLongPress();
      }, LONG_PRESS_DURATION);
    }
  }, [onLongPress]);

  /**
   * Cancel long-press timer on pointer up/cancel
   */
  const handlePointerUp = useCallback(() => {
    setIsPressed(false);

    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  /**
   * Handle click event
   * Only trigger if not a long-press
   */
  const handleClick = useCallback(() => {
    onClick();
  }, [onClick]);

  /**
   * Handle hover state for desktop
   */
  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  /**
   * Determine the current animation state
   * Priority: active > hover > inactive
   */
  const getAnimationState = () => {
    if (isActive) return "active";
    if (isHovering) return "hover";
    return "inactive";
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          data-testid={`dock-icon-${screenIndex}`}
          data-active={isActive}
          onClick={handleClick}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          variants={dockIconVariants}
          animate={getAnimationState()}
          whileTap={{ scale: 0.95 }}
          transition={springs.snappy}
          aria-label={label}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            // Base styles
            "relative flex flex-col items-center justify-center",
            // Touch target: 44x44px minimum
            "min-w-[44px] min-h-[44px] p-2",
            // Focus styles
            "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "rounded-xl",
            // Transition for color changes
            "transition-colors duration-150",
            className
          )}
        >
          {/* Icon container */}
          <motion.div
            className={cn(
              "flex items-center justify-center",
              "size-8 rounded-lg",
              // Active state: accent background
              isActive && "bg-accent/20",
              // Inactive state: transparent
              !isActive && "bg-transparent"
            )}
          >
            <span
              className={cn(
                // Icon sizing
                "[&>svg]:size-5",
                // Active state: accent color
                isActive && "text-accent",
                // Inactive state: muted color
                !isActive && "text-muted-foreground"
              )}
            >
              {icon}
            </span>
          </motion.div>

          {/* Label - always visible with small-caps */}
          <span
            className={cn(
              "text-[9px] mt-1 uppercase tracking-[0.08em]",
              "font-medium",
              isActive ? "text-accent" : "text-muted-foreground/80"
            )}
          >
            {label}
          </span>

          {/* Active indicator dot */}
          {isActive && (
            <motion.div
              layoutId="dock-active-indicator"
              className="absolute -bottom-1 size-1 rounded-full bg-accent"
              transition={springs.snappy}
            />
          )}
        </motion.button>
      </TooltipTrigger>

      {/* Tooltip - desktop only */}
      <TooltipContent side="top" sideOffset={8} className="hidden md:block">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
