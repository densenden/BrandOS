"use client";

/**
 * AppGrid Component
 *
 * Responsive grid layout for app icons on the Home screen.
 * Displays apps in a grid with responsive columns:
 * - Desktop (1024px+): 4 columns
 * - Tablet (768px-1023px): 3 columns
 * - Mobile (<768px): 2 columns
 */
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { AppGridItem } from "./AppGridItem";
import type { AppItem } from "@/types";

interface AppGridProps {
  /** Array of apps to display */
  apps: AppItem[];
  /** Additional CSS classes */
  className?: string;
}

export function AppGrid({ apps, className }: AppGridProps) {
  return (
    <motion.div
      data-testid="app-grid"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn(
        // Grid layout with responsive columns
        "grid",
        "grid-cols-2", // Mobile: 2 columns
        "md:grid-cols-3", // Tablet: 3 columns
        "lg:grid-cols-4", // Desktop: 4 columns
        // Spacing
        "gap-4",
        // Sizing
        "max-w-[600px]",
        "w-full",
        "mx-auto",
        className
      )}
    >
      {apps.map((app) => (
        <motion.div key={app.id} variants={staggerItem}>
          <AppGridItem
            id={app.id}
            icon={app.icon}
            label={app.name}
            status={app.status}
            description={app.description}
            dependencies={app.dependencies}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
