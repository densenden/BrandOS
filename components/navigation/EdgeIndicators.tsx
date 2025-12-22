"use client";

/**
 * EdgeIndicators Component
 *
 * Subtle visual indicators at screen edges to hint at adjacent content.
 * Shows shadows or dots based on current screen position.
 */
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs, fadeVariants } from "@/lib/motion";
import { useNavigation } from "@/contexts/NavigationContext";

interface EdgeIndicatorsProps {
  /** Additional CSS classes */
  className?: string;
}

export function EdgeIndicators({ className }: EdgeIndicatorsProps) {
  const { currentScreen } = useNavigation();

  // Calculate which indicators to show
  const showLeftIndicator = currentScreen > 0;
  const showRightIndicator = currentScreen < 6;

  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 right-0",
        "pointer-events-none",
        "z-40", // Below shell chrome but above screens
        className
      )}
      aria-hidden="true"
    >
      {/* Left edge indicator */}
      <AnimatePresence>
        {showLeftIndicator && (
          <motion.div
            key="left-indicator"
            data-testid="edge-indicator-left"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            transition={springs.smooth}
            className={cn(
              "absolute left-0 top-0 bottom-0",
              "w-8 md:w-12",
              // Gradient shadow effect
              "bg-gradient-to-r from-black/5 to-transparent",
              "dark:from-white/5 dark:to-transparent"
            )}
          >
            {/* Indicator dots */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right edge indicator */}
      <AnimatePresence>
        {showRightIndicator && (
          <motion.div
            key="right-indicator"
            data-testid="edge-indicator-right"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            transition={springs.smooth}
            className={cn(
              "absolute right-0 top-0 bottom-0",
              "w-8 md:w-12",
              // Gradient shadow effect
              "bg-gradient-to-l from-black/5 to-transparent",
              "dark:from-white/5 dark:to-transparent"
            )}
          >
            {/* Indicator dots */}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen position indicator dots at bottom */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1, 2, 3, 4, 5, 6].map((index) => (
          <motion.div
            key={index}
            className={cn(
              "w-2 h-2 rounded-full transition-colors duration-200",
              index === currentScreen
                ? "bg-accent"
                : "bg-muted-foreground/30"
            )}
            animate={{
              scale: index === currentScreen ? 1.25 : 1,
            }}
            transition={springs.snappy}
          />
        ))}
      </div>
    </div>
  );
}
