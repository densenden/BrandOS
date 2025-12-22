"use client";

/**
 * TemplateCard Component
 *
 * Card displaying a template with preview and use actions.
 * Features:
 * - Template name and description
 * - Usage count badge
 * - Preview and Use buttons
 * - Hover effects
 */

import React from "react";
import { motion } from "framer-motion";
import { Eye, Copy, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { type Template } from "@/lib/mockTemplates";
import { cardHoverVariants, transitions, staggerItem } from "@/lib/motion";
import { formatDate } from "@/lib/mockData";

interface TemplateCardProps {
  /** Template data */
  template: Template;
  /** Callback when preview is clicked */
  onPreview: (template: Template) => void;
  /** Callback when use template is clicked */
  onUse: (template: Template) => void;
  /** Additional CSS classes */
  className?: string;
}

export function TemplateCard({ template, onPreview, onUse, className }: TemplateCardProps) {
  // Get first few lines of content for preview
  const previewText = template.content
    .split("\n")
    .filter((line) => line.trim() && !line.startsWith("#"))
    .slice(0, 2)
    .join(" ")
    .slice(0, 100);

  return (
    <motion.div
      variants={staggerItem}
      className={cn("group", className)}
    >
      <motion.div
        variants={cardHoverVariants}
        initial="rest"
        whileHover="hover"
        transition={transitions.fast}
        className={cn(
          "glass-primary rounded-xl p-5",
          "transition-[border-color] duration-150",
          "hover:border-primary/40",
          "h-full flex flex-col"
        )}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-medium text-foreground truncate">{template.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
              {template.description}
            </p>
          </div>

          {/* Usage badge */}
          <Badge variant="outline" className="text-[10px] flex-shrink-0">
            <TrendingUp className="w-2.5 h-2.5 mr-1" />
            {template.usageCount}
          </Badge>
        </div>

        {/* Preview text */}
        <div className="flex-1 mb-4">
          <p className="text-xs text-muted-foreground/70 line-clamp-3">
            {previewText}...
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <span className="text-[10px] text-muted-foreground/60">
            Updated {formatDate(template.updatedAt)}
          </span>

          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => onPreview(template)}
            >
              <Eye className="w-3 h-3 mr-1" />
              Preview
            </Button>
            <Button
              variant="default"
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => onUse(template)}
            >
              <Copy className="w-3 h-3 mr-1" />
              Use
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
