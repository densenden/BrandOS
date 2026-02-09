"use client";

/**
 * ImpactNode Component
 *
 * Individual node in the Impact Graph visualization.
 * Displays a document, ruleset, or app with status indicator.
 *
 * Features:
 * - Status indicator dot with color coding
 * - Hover state with glow effect
 * - Click to select/highlight connected paths
 * - Scale animation on hover
 */
import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  FileCode,
  MessageSquare,
  PenTool,
  Layout,
  Heart,
  BookOpen,
  MessageCircle,
  Palette,
  Shield,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import type { ImpactNodeType, AppStatus, RulesetStatus } from "@/types";

/**
 * Icon mapping for different node types
 */
const documentIconMap: Record<string, LucideIcon> = {
  "Values.md": Heart,
  "Narrative.md": BookOpen,
  "Tone.md": MessageCircle,
  "VisualCodes.md": Palette,
  "Governance.md": Shield,
};

const appIconMap: Record<string, LucideIcon> = {
  "ask-brand": MessageSquare,
  "brand-writing": PenTool,
  "template-studio": Layout,
};

/**
 * Status color configuration
 */
const statusColors: Record<string, { dot: string; glow: string }> = {
  // App statuses
  synced: { dot: "bg-green-500", glow: "shadow-green-500/30" },
  "needs-review": { dot: "bg-orange-500", glow: "shadow-orange-500/30" },
  compiling: { dot: "bg-blue-500 animate-pulse", glow: "shadow-blue-500/30" },
  error: { dot: "bg-red-500", glow: "shadow-red-500/30" },
  // Ruleset statuses
  compiled: { dot: "bg-green-500", glow: "shadow-green-500/30" },
  stale: { dot: "bg-yellow-500", glow: "shadow-yellow-500/30" },
  // Document status
  active: { dot: "bg-primary", glow: "shadow-primary/30" },
};

interface ImpactNodeProps {
  /** Unique identifier */
  id: string;
  /** Display name */
  name: string;
  /** Node type */
  type: ImpactNodeType;
  /** Current status */
  status: AppStatus | RulesetStatus | "active";
  /** Whether this node is highlighted (part of hovered path) */
  isHighlighted?: boolean;
  /** Whether any node is currently hovered (for dimming) */
  isDimmed?: boolean;
  /** Whether to show "Just edited" badge */
  showJustEdited?: boolean;
  /** Tab index for keyboard navigation */
  tabIndex?: number;
  /** Click handler */
  onClick?: () => void;
  /** Mouse enter handler for hover detection */
  onMouseEnter?: () => void;
  /** Mouse leave handler */
  onMouseLeave?: () => void;
  /** Additional class names */
  className?: string;
}

/**
 * Get icon component for a node
 */
function getNodeIcon(id: string, type: ImpactNodeType): LucideIcon {
  if (type === "document") {
    return documentIconMap[id] || FileText;
  }
  if (type === "app") {
    return appIconMap[id] || MessageSquare;
  }
  return FileCode;
}

/**
 * Animation variants for the node
 */
const nodeVariants = {
  rest: {
    scale: 1,
    opacity: 1,
  },
  hover: {
    scale: 1.02,
  },
  dimmed: {
    opacity: 0.4,
  },
  highlighted: {
    scale: 1.02,
    opacity: 1,
  },
};

export function ImpactNode({
  id,
  name,
  type,
  status,
  isHighlighted = false,
  isDimmed = false,
  showJustEdited = false,
  tabIndex = 0,
  onClick,
  onMouseEnter,
  onMouseLeave,
  className,
}: ImpactNodeProps) {
  const IconComponent = getNodeIcon(id, type);
  const statusConfig = statusColors[status] || statusColors.active;

  /**
   * Determine the animation state
   */
  const getAnimationState = () => {
    if (isHighlighted) return "highlighted";
    if (isDimmed) return "dimmed";
    return "rest";
  };

  /**
   * Get border color based on type
   */
  const getBorderColor = () => {
    switch (type) {
      case "document":
        return "border-l-primary";
      case "ruleset":
        return "border-l-accent";
      case "app":
        return "border-l-secondary";
      default:
        return "border-l-primary";
    }
  };

  return (
    <motion.button
      data-testid={`impact-node-${id}`}
      variants={nodeVariants}
      initial="rest"
      animate={getAnimationState()}
      whileHover="hover"
      transition={springs.snappy}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        // Base styles
        "glass-primary rounded-lg p-3 w-full text-left",
        "border-l-2",
        getBorderColor(),
        // Focus styles
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        // Hover glow effect
        isHighlighted && `shadow-lg ${statusConfig.glow}`,
        // Cursor
        "cursor-pointer",
        className
      )}
      type="button"
      tabIndex={tabIndex}
      aria-label={`${name}, ${type}, status: ${status}`}
    >
      <div className="flex items-center gap-2.5">
        {/* Icon */}
        <div
          className={cn(
            "w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0",
            type === "document" && "bg-primary/10",
            type === "ruleset" && "bg-accent/10",
            type === "app" && "bg-secondary/10"
          )}
        >
          <IconComponent
            className={cn(
              "w-3.5 h-3.5",
              type === "document" && "text-primary",
              type === "ruleset" && "text-accent",
              type === "app" && "text-secondary"
            )}
            strokeWidth={1.5}
          />
        </div>

        {/* Name and status */}
        <div className="flex-1 min-w-0 flex items-center gap-1.5">
          <span className="text-xs font-medium text-foreground truncate">
            {name}
          </span>
          {showJustEdited && (
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 py-0 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 flex-shrink-0"
            >
              Just edited
            </Badge>
          )}
        </div>

        {/* Status dot */}
        <div
          className={cn(
            "w-2 h-2 rounded-full flex-shrink-0",
            statusConfig.dot
          )}
          aria-hidden="true"
        />
      </div>
    </motion.button>
  );
}
