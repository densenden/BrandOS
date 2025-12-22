"use client";

/**
 * TemplateCategories Component
 *
 * Horizontal tabs for filtering templates by category.
 * Features:
 * - Scrollable on mobile
 * - Active state styling
 * - Template count badges
 */

import React from "react";
import { motion } from "framer-motion";
import { Mail, Share2, Presentation, FileText, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { type TemplateCategory, categoryLabels, getCategoryCounts } from "@/lib/mockTemplates";
import { springs } from "@/lib/motion";

interface TemplateCategoriesProps {
  /** Currently active category */
  activeCategory: TemplateCategory;
  /** Callback when category changes */
  onCategoryChange: (category: TemplateCategory) => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Icon mapping for categories
 */
const categoryIcons: Record<TemplateCategory, LucideIcon> = {
  email: Mail,
  social: Share2,
  presentation: Presentation,
  document: FileText,
};

/**
 * All available categories
 */
const categories: TemplateCategory[] = ["email", "social", "presentation", "document"];

export function TemplateCategories({
  activeCategory,
  onCategoryChange,
  className,
}: TemplateCategoriesProps) {
  const counts = getCategoryCounts();

  return (
    <div
      className={cn(
        "flex gap-2 overflow-x-auto pb-2 scrollbar-hide",
        "-mx-4 px-4 md:mx-0 md:px-0",
        className
      )}
      role="tablist"
      aria-label="Template categories"
    >
      {categories.map((category) => {
        const Icon = categoryIcons[category];
        const isActive = category === activeCategory;
        const count = counts[category];

        return (
          <motion.button
            key={category}
            role="tab"
            aria-selected={isActive}
            aria-controls={`${category}-panel`}
            onClick={() => onCategoryChange(category)}
            className={cn(
              "relative flex items-center gap-2 px-4 py-2 rounded-lg",
              "text-sm font-medium whitespace-nowrap",
              "transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
            whileTap={{ scale: 0.97 }}
            transition={springs.snappy}
          >
            <Icon className="w-4 h-4" strokeWidth={1.5} />
            <span>{categoryLabels[category]}</span>
            <span
              className={cn(
                "text-xs px-1.5 py-0.5 rounded-full",
                isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
              )}
            >
              {count}
            </span>

            {/* Active indicator */}
            {isActive && (
              <motion.div
                layoutId="category-indicator"
                className="absolute inset-0 rounded-lg glass-primary -z-10"
                transition={springs.smooth}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
