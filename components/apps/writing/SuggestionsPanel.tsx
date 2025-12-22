"use client";

/**
 * SuggestionsPanel Component
 *
 * Displays improvement suggestions from brand alignment check.
 * Each suggestion is categorized with a colored badge.
 */

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles, Target, LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/lib/motion";
import type { WritingSuggestion } from "@/hooks/useWritingAssistant";

interface SuggestionsPanelProps {
  /** List of suggestions */
  suggestions: WritingSuggestion[];
  /** Callback when suggestion is clicked */
  onSuggestionClick?: (suggestion: WritingSuggestion) => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Category configuration
 */
const categoryConfig: Record<
  WritingSuggestion["category"],
  {
    label: string;
    icon: LucideIcon;
    variant: "default" | "secondary" | "outline";
    className: string;
  }
> = {
  tone: {
    label: "Tone",
    icon: MessageCircle,
    variant: "secondary",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  clarity: {
    label: "Clarity",
    icon: Sparkles,
    variant: "secondary",
    className: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  },
  brand: {
    label: "Brand",
    icon: Target,
    variant: "secondary",
    className: "bg-primary/10 text-primary border-primary/20",
  },
};

/**
 * Single suggestion item
 */
function SuggestionItem({
  suggestion,
  onClick,
}: {
  suggestion: WritingSuggestion;
  onClick?: () => void;
}) {
  const config = categoryConfig[suggestion.category];
  const Icon = config.icon;

  return (
    <motion.button
      variants={staggerItem}
      onClick={onClick}
      className={cn(
        "w-full text-left p-3 rounded-lg",
        "glass-primary",
        "hover:border-primary/40 transition-colors duration-150",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "outline-none",
        onClick && "cursor-pointer"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Category badge */}
        <Badge variant="outline" className={cn("shrink-0", config.className)}>
          <Icon className="w-3 h-3 mr-1" />
          {config.label}
        </Badge>

        {/* Suggestion text */}
        <p className="text-sm text-foreground/90 leading-relaxed flex-1">
          {suggestion.text}
        </p>
      </div>
    </motion.button>
  );
}

/**
 * SuggestionsPanel Component
 *
 * Displays a list of improvement suggestions.
 */
export function SuggestionsPanel({
  suggestions,
  onSuggestionClick,
  className,
}: SuggestionsPanelProps) {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className={cn("space-y-3", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">
          Improvement Suggestions
        </h3>
        <span className="text-xs text-muted-foreground">
          {suggestions.length} suggestion{suggestions.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Suggestions list */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-2"
      >
        {suggestions.map((suggestion) => (
          <SuggestionItem
            key={suggestion.id}
            suggestion={suggestion}
            onClick={onSuggestionClick ? () => onSuggestionClick(suggestion) : undefined}
          />
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Compact suggestions list for mobile
 */
export function SuggestionsCompact({
  suggestions,
  className,
}: {
  suggestions: WritingSuggestion[];
  className?: string;
}) {
  if (suggestions.length === 0) {
    return null;
  }

  // Group by category
  const grouped = suggestions.reduce(
    (acc, suggestion) => {
      acc[suggestion.category] = (acc[suggestion.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {Object.entries(grouped).map(([category, count]) => {
        const config = categoryConfig[category as WritingSuggestion["category"]];
        const Icon = config.icon;

        return (
          <Badge
            key={category}
            variant="outline"
            className={cn("text-xs", config.className)}
          >
            <Icon className="w-3 h-3 mr-1" />
            {count} {config.label}
          </Badge>
        );
      })}
    </div>
  );
}
