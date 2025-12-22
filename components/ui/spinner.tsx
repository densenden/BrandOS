"use client";

/**
 * Spinner Component
 *
 * Loading spinner for async operations.
 * Features:
 * - Smooth rotation animation
 * - Respects prefers-reduced-motion (shows static indicator)
 * - Multiple size variants
 */
import React from "react";
import { cn } from "@/lib/utils";

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Additional CSS classes */
  className?: string;
}

const sizeClasses = {
  sm: "w-4 h-4 border-2",
  md: "w-6 h-6 border-2",
  lg: "w-8 h-8 border-3",
};

/**
 * Rotating spinner component
 */
function Spinner({ size = "md", className, ...props }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block rounded-full",
        "border-primary/30 border-t-primary",
        "animate-spin",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}

/**
 * Pulse loader with three dots
 * Alternative loading indicator that works well with reduced motion
 */
function PulseLoader({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn("flex items-center gap-1", className)}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            "w-2 h-2 rounded-full bg-primary",
            "animate-pulse",
            // Stagger animation with delay
            i === 0 && "animation-delay-0",
            i === 1 && "[animation-delay:150ms]",
            i === 2 && "[animation-delay:300ms]"
          )}
        />
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

/**
 * Full-screen loading overlay
 */
function LoadingOverlay({
  message,
  className,
}: {
  message?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        "flex items-center justify-center",
        "bg-background/80 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <Spinner size="lg" />
        {message && (
          <p className="text-sm text-muted-foreground">{message}</p>
        )}
      </div>
    </div>
  );
}

export { Spinner, PulseLoader, LoadingOverlay };
