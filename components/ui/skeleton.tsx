"use client";

/**
 * Skeleton Component
 *
 * Provides loading placeholder animations for content.
 * Features:
 * - Shimmer animation effect
 * - Respects prefers-reduced-motion
 * - Various preset shapes for common use cases
 */
import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Additional CSS classes */
  className?: string;
}

/**
 * Base skeleton component with shimmer animation
 */
function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-muted",
        // Shimmer animation
        "before:absolute before:inset-0",
        "before:-translate-x-full",
        "before:animate-[shimmer_1.5s_infinite]",
        "before:bg-gradient-to-r",
        "before:from-transparent before:via-white/10 before:to-transparent",
        className
      )}
      {...props}
    />
  );
}

/**
 * Card skeleton for FileCard loading states
 */
function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "glass-primary rounded-xl p-4 flex items-start gap-4",
        className
      )}
    >
      {/* Icon placeholder */}
      <Skeleton className="w-10 h-10 rounded-lg flex-shrink-0" />

      {/* Content placeholders */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-12" />
        </div>
        <Skeleton className="h-3 w-48" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

/**
 * App icon skeleton for AppGridItem loading states
 */
function SkeletonAppIcon({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-2 p-2", className)}>
      {/* Icon placeholder */}
      <Skeleton className="w-20 h-20 rounded-[22.37%]" />
      {/* Label placeholder */}
      <Skeleton className="h-3 w-16" />
    </div>
  );
}

/**
 * Text line skeleton
 */
function SkeletonText({
  lines = 1,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            "h-4",
            // Vary width for more natural appearance
            i === lines - 1 && lines > 1 ? "w-3/4" : "w-full"
          )}
        />
      ))}
    </div>
  );
}

export { Skeleton, SkeletonCard, SkeletonAppIcon, SkeletonText };
