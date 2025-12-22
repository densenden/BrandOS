"use client";

/**
 * AlignmentScore Component
 *
 * Displays brand alignment score as a visual indicator.
 * Color-coded: green (80+), yellow (50-79), red (<50)
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";

interface AlignmentScoreProps {
  /** Alignment score (0-100) */
  score: number | null;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Additional CSS classes */
  className?: string;
}

/**
 * Get color class based on score
 */
function getScoreColor(score: number): {
  bg: string;
  text: string;
  ring: string;
  label: string;
} {
  if (score >= 80) {
    return {
      bg: "bg-green-500/20",
      text: "text-green-600 dark:text-green-400",
      ring: "ring-green-500/30",
      label: "Excellent",
    };
  }
  if (score >= 50) {
    return {
      bg: "bg-yellow-500/20",
      text: "text-yellow-600 dark:text-yellow-400",
      ring: "ring-yellow-500/30",
      label: "Needs Work",
    };
  }
  return {
    bg: "bg-red-500/20",
    text: "text-red-600 dark:text-red-400",
    ring: "ring-red-500/30",
    label: "Low Alignment",
  };
}

/**
 * Size configurations
 */
const sizeConfig = {
  sm: {
    container: "w-12 h-12",
    score: "text-sm",
    label: "text-[10px]",
    strokeWidth: 3,
  },
  md: {
    container: "w-20 h-20",
    score: "text-xl",
    label: "text-xs",
    strokeWidth: 4,
  },
  lg: {
    container: "w-28 h-28",
    score: "text-2xl",
    label: "text-sm",
    strokeWidth: 5,
  },
};

/**
 * AlignmentScore Component
 *
 * Circular progress indicator showing brand alignment score.
 */
export function AlignmentScore({ score, size = "md", className }: AlignmentScoreProps) {
  if (score === null) {
    return null;
  }

  const colors = getScoreColor(score);
  const config = sizeConfig[size];

  // Calculate circle properties
  const radius = size === "sm" ? 20 : size === "md" ? 36 : 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={springs.smooth}
      className={cn(
        "flex flex-col items-center gap-2",
        className
      )}
    >
      {/* Circular progress */}
      <div className={cn("relative", config.container)}>
        <svg
          className="w-full h-full -rotate-90"
          viewBox={`0 0 ${(radius + 10) * 2} ${(radius + 10) * 2}`}
        >
          {/* Background circle */}
          <circle
            cx={radius + 10}
            cy={radius + 10}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={config.strokeWidth}
            className="text-muted/30"
          />
          {/* Progress circle */}
          <motion.circle
            cx={radius + 10}
            cy={radius + 10}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            className={colors.text}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ ...springs.smooth, delay: 0.2 }}
            style={{
              strokeDasharray: circumference,
            }}
          />
        </svg>

        {/* Score number */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={cn("font-medium", config.score, colors.text)}
          >
            {Math.round(score)}
          </motion.span>
        </div>
      </div>

      {/* Label */}
      <motion.span
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={cn(
          "font-medium",
          config.label,
          colors.text
        )}
      >
        {colors.label}
      </motion.span>
    </motion.div>
  );
}

/**
 * Compact alignment badge for inline display
 */
export function AlignmentBadge({ score, className }: { score: number | null; className?: string }) {
  if (score === null) {
    return null;
  }

  const colors = getScoreColor(score);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={springs.snappy}
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-1 rounded-full",
        colors.bg,
        "ring-1",
        colors.ring,
        className
      )}
    >
      <span className={cn("text-xs font-medium", colors.text)}>
        {Math.round(score)}%
      </span>
      <span className={cn("text-[10px]", colors.text)}>
        {colors.label}
      </span>
    </motion.div>
  );
}
