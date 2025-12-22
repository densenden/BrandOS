"use client";

/**
 * FileCard Component
 *
 * Card component for displaying brand intelligence files.
 * Features:
 * - Icon (40x40px), filename, description, version badge, last updated
 * - Glass-primary styling
 * - Hover: translateY(-2px) lift with border highlight (desktop only)
 * - Click: triggers modal open
 * - Long-press: quick preview (placeholder for diff)
 *
 * Animation features:
 * - Desktop hover: translateY(-2px), border highlight, transition 150ms
 * - Uses GPU-accelerated transform and opacity properties only
 */
import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  BookOpen,
  MessageCircle,
  Palette,
  Shield,
  FileText,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/mockData";

/**
 * Icon mapping from string names to Lucide components
 */
const iconMap: Record<string, LucideIcon> = {
  Heart,
  BookOpen,
  MessageCircle,
  Palette,
  Shield,
  FileText,
};

interface FileCardProps {
  /** Unique identifier */
  id: string;
  /** Icon name from Lucide */
  icon: string;
  /** Filename with extension */
  filename: string;
  /** Brief description (1 line) */
  description: string;
  /** Version string (e.g., "v2.3.0") */
  version: string;
  /** Last updated date */
  lastUpdated: Date;
  /** Click handler (opens modal) */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Long press duration in milliseconds
 */
const LONG_PRESS_DURATION = 300;

/**
 * Card hover variants with translateY(-2px) lift
 * Only uses GPU-accelerated properties (transform, opacity)
 */
const cardHoverVariants = {
  rest: {
    y: 0,
    scale: 1,
  },
  hover: {
    y: -2,
    scale: 1,
  },
};

/**
 * Card transition configuration
 * 150ms duration with ease-standard curve
 */
const cardTransition = {
  type: "tween" as const,
  duration: 0.15,
  ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
};

export function FileCard({
  id,
  icon,
  filename,
  description,
  version,
  lastUpdated,
  onClick,
  className,
}: FileCardProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [showQuickPreview, setShowQuickPreview] = useState(false);
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Get the icon component
  const IconComponent = iconMap[icon] || FileText;

  // Format the date
  const formattedDate = formatDate(lastUpdated);

  /**
   * Handle long press start
   */
  const handlePointerDown = useCallback(() => {
    longPressTimerRef.current = setTimeout(() => {
      setShowQuickPreview(true);
    }, LONG_PRESS_DURATION);
  }, []);

  /**
   * Handle pointer up - cancel long press or trigger click
   */
  const handlePointerUp = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    // If preview is not showing, it was a tap - trigger click
    if (!showQuickPreview && onClick) {
      onClick();
    }
  }, [showQuickPreview, onClick]);

  /**
   * Handle pointer leave
   */
  const handlePointerLeave = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    setShowQuickPreview(false);
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
      }
    };
  }, []);

  return (
    <motion.button
      data-testid={`file-card-${id}`}
      data-hover-lift="true"
      variants={cardHoverVariants}
      initial="rest"
      whileHover="hover"
      transition={cardTransition}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={cn(
        // Base styling
        "glass-primary",
        "rounded-xl",
        // Layout
        "relative flex items-start gap-4",
        "w-full",
        "p-4",
        "text-left",
        // Interaction
        "cursor-pointer",
        "select-none",
        // Focus
        "outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-ring",
        "focus-visible:ring-offset-2",
        // Transition for border color (150ms)
        "transition-[border-color] duration-150",
        // Hover border highlight (desktop only via @media in globals.css)
        isHovering && "border-primary/40",
        className
      )}
      type="button"
      aria-label={`Open ${filename}, version ${version}, last updated ${formattedDate}`}
    >
      {/* Icon */}
      <div
        className={cn(
          "w-10 h-10",
          "rounded-lg",
          "bg-primary/10",
          "flex items-center justify-center",
          "flex-shrink-0"
        )}
      >
        <IconComponent className="w-5 h-5 text-primary" strokeWidth={1.5} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Filename and version */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-foreground truncate">
            {filename}
          </span>
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 font-mono">
            {version}
          </Badge>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground truncate mb-2">
          {description}
        </p>

        {/* Last updated */}
        <span className="text-[10px] text-muted-foreground/70">
          Updated {formattedDate}
        </span>
      </div>

      {/* Quick Preview Overlay (placeholder) */}
      {showQuickPreview && (
        <div
          className={cn(
            "absolute inset-0",
            "bg-background/95",
            "backdrop-blur-sm",
            "rounded-xl",
            "flex items-center justify-center",
            "z-10"
          )}
        >
          <div className="text-center p-4">
            <p className="text-xs text-muted-foreground">
              Diff preview coming soon
            </p>
            <p className="text-[10px] text-muted-foreground/70 mt-1">
              Compare changes since last version
            </p>
          </div>
        </div>
      )}
    </motion.button>
  );
}
