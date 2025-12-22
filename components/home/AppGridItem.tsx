"use client";

/**
 * AppGridItem Component
 *
 * Individual app icon in the AppGrid. Features:
 * - Icon with 22.37% border-radius
 * - Status badge (synced/needs-review/compiling)
 * - Long-press (300ms) or hover triggers preview card
 * - Scale to 0.97 during press (tap feedback)
 *
 * Animation features:
 * - Press: scale(0.97) with 100ms transition
 * - Hover: subtle scale(1.02), transition 150ms (desktop only)
 * - Uses GPU-accelerated transform property only
 */
import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence, type Transition } from "framer-motion";
import {
  MessageSquare,
  PenTool,
  Layout,
  Settings,
  RefreshCw,
  History,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { AppPreviewCard } from "./AppPreviewCard";
import type { AppStatus } from "@/types";

/**
 * Icon mapping from string names to Lucide components
 */
const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  PenTool,
  Layout,
  Settings,
  RefreshCw,
  History,
};

interface AppGridItemProps {
  /** Unique identifier */
  id: string;
  /** Icon name from Lucide */
  icon: string;
  /** App label displayed below icon */
  label: string;
  /** Sync status */
  status: AppStatus;
  /** App description for preview */
  description: string;
  /** Dependencies list for preview */
  dependencies: string[];
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Status badge variants
 */
const statusVariants: Record<AppStatus, { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
  synced: { variant: "outline", label: "Synced" },
  "needs-review": { variant: "secondary", label: "Review" },
  compiling: { variant: "default", label: "Compiling" },
  error: { variant: "destructive", label: "Error" },
};

/**
 * Long press duration in milliseconds
 */
const LONG_PRESS_DURATION = 300;

/**
 * App grid item animation variants
 * - rest: normal scale
 * - pressed: scale(0.97) for tap feedback
 * - hover: scale(1.02) for desktop hover (subtle lift)
 */
const appGridItemVariants = {
  rest: {
    scale: 1,
  },
  pressed: {
    scale: 0.97,
  },
  hover: {
    scale: 1.02,
  },
};

/**
 * Transition configuration
 * Press: 100ms instant
 * Hover: 150ms with ease-standard
 */
const appGridItemTransition: Transition = {
  type: "tween",
  duration: 0.15,
  ease: [0.25, 0.46, 0.45, 0.94], // --ease-standard
};

export function AppGridItem({
  id,
  icon,
  label,
  status,
  description,
  dependencies,
  onClick,
  className,
}: AppGridItemProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Get the icon component
  const IconComponent = iconMap[icon] || MessageSquare;

  // Get status badge config
  const statusConfig = statusVariants[status] || statusVariants.synced;

  /**
   * Determine the current animation state
   * Priority: pressed > hover > rest
   */
  const getAnimationState = () => {
    if (isPressed) return "pressed";
    if (isHovering) return "hover";
    return "rest";
  };

  /**
   * Start long press timer
   */
  const handlePointerDown = useCallback(() => {
    setIsPressed(true);
    longPressTimerRef.current = setTimeout(() => {
      setShowPreview(true);
    }, LONG_PRESS_DURATION);
  }, []);

  /**
   * Cancel long press and handle click
   */
  const handlePointerUp = useCallback(() => {
    setIsPressed(false);
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    // If preview is not showing, it was a tap - trigger click
    if (!showPreview && onClick) {
      onClick();
    }
  }, [showPreview, onClick]);

  /**
   * Cancel on pointer leave
   */
  const handlePointerLeave = useCallback(() => {
    setIsPressed(false);
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  /**
   * Handle hover for desktop preview and scale effect
   */
  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
    hoverTimerRef.current = setTimeout(() => {
      setShowPreview(true);
    }, LONG_PRESS_DURATION);
  }, []);

  /**
   * Handle hover end
   */
  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowPreview(false);
  }, []);

  /**
   * Close preview
   */
  const handleClosePreview = useCallback(() => {
    setShowPreview(false);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
      }
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.button
        data-testid={`app-grid-item-${id}`}
        variants={appGridItemVariants}
        initial="rest"
        animate={getAnimationState()}
        transition={appGridItemTransition}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={cn(
          // Layout
          "flex flex-col items-center gap-2",
          "w-full",
          "p-2",
          // Touch target
          "min-h-[100px]",
          // Interaction
          "cursor-pointer",
          "select-none",
          "touch-manipulation",
          // Focus
          "outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-ring",
          "focus-visible:ring-offset-2",
          "rounded-lg",
          className
        )}
        type="button"
        aria-label={`${label} app, status: ${statusConfig.label}`}
      >
        {/* Icon container */}
        <div
          className={cn(
            // Size
            "w-20 h-20",
            // Icon container styling - 22.37% border radius
            "rounded-[22.37%]",
            // Background
            "glass-primary",
            // Layout
            "flex items-center justify-center",
            // Transition for border color
            "transition-[border-color] duration-150",
            // Hover state border highlight
            isHovering && "border-primary/40"
          )}
        >
          <IconComponent className="w-8 h-8 text-primary" strokeWidth={1.5} />
        </div>

        {/* Label */}
        <span
          className={cn(
            "text-xs font-medium",
            "text-foreground",
            "truncate",
            "max-w-full",
            "text-center"
          )}
        >
          {label}
        </span>

        {/* Status badge */}
        {status !== "synced" && (
          <Badge
            variant={statusConfig.variant}
            className="text-[10px] px-1.5 py-0"
          >
            {statusConfig.label}
          </Badge>
        )}
      </motion.button>

      {/* Preview Card */}
      <AnimatePresence>
        {showPreview && (
          <AppPreviewCard
            id={id}
            label={label}
            description={description}
            dependencies={dependencies}
            onClose={handleClosePreview}
            onOpen={onClick}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
