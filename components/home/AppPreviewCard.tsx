"use client";

/**
 * AppPreviewCard Component
 *
 * Preview card that appears on long-press/hover of AppGridItem.
 * Shows app description, dependencies, and action buttons.
 *
 * Animation: scale 0.8 -> 1, opacity 0 -> 1
 * Spring config: { stiffness: 400, damping: 25 }
 */
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { previewCardVariants } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AppPreviewCardProps {
  /** App ID */
  id: string;
  /** App label/name */
  label: string;
  /** App description */
  description: string;
  /** Dependencies list */
  dependencies: string[];
  /** Close handler */
  onClose: () => void;
  /** Open app handler */
  onOpen?: () => void;
}

export function AppPreviewCard({
  id,
  label,
  description,
  dependencies,
  onClose,
  onOpen,
}: AppPreviewCardProps) {
  return (
    <motion.div
      data-testid="app-preview-card"
      variants={previewCardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={cn(
        // Positioning - floating above the grid item
        "absolute",
        "z-50",
        "left-1/2",
        "-translate-x-1/2",
        "top-full",
        "mt-2",
        // Sizing
        "w-64",
        "min-w-[256px]",
        // Opaque glass styling for readability
        "glass-overlay",
        "rounded-xl",
        // Padding
        "p-4"
      )}
      role="dialog"
      aria-label={`${label} preview`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-sm font-medium text-foreground">{label}</h3>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
        {description}
      </p>

      {/* Dependencies */}
      {dependencies.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <GitBranch className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Dependencies</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {dependencies.map((dep) => (
              <Badge
                key={dep}
                variant="outline"
                className="text-[10px] px-1.5 py-0 font-mono"
              >
                {dep}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          size="sm"
          className="flex-1 text-xs"
          onClick={onOpen}
        >
          <ExternalLink className="w-3 h-3 mr-1" />
          Open
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="text-xs"
          onClick={onClose}
        >
          View Dependencies
        </Button>
      </div>
    </motion.div>
  );
}
