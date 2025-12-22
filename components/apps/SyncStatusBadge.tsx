"use client";

/**
 * SyncStatusBadge Component
 *
 * Translation Layer sync indicator for app pages.
 * Shows connection status with last sync time.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import { useBrandContext, type SyncStatus } from "@/contexts/BrandContext";

interface SyncStatusBadgeProps {
  /** Additional CSS classes */
  className?: string;
}

/**
 * Status configuration
 */
const statusConfig: Record<
  SyncStatus,
  {
    label: string;
    dotClass: string;
    variant: "default" | "secondary" | "destructive" | "outline";
  }
> = {
  synced: {
    label: "Synced",
    dotClass: "bg-green-500",
    variant: "outline",
  },
  syncing: {
    label: "Syncing",
    dotClass: "bg-blue-500 animate-pulse",
    variant: "secondary",
  },
  error: {
    label: "Error",
    dotClass: "bg-red-500",
    variant: "destructive",
  },
};

/**
 * Format relative time
 */
function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);

  if (diffSecs < 60) {
    return "just now";
  }
  if (diffMins < 60) {
    return `${diffMins}m ago`;
  }
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }
  return date.toLocaleDateString();
}

/**
 * SyncStatusBadge Component
 *
 * Shows sync status with hover tooltip and click-to-refresh.
 */
export function SyncStatusBadge({ className }: SyncStatusBadgeProps) {
  const { syncStatus, lastSync, refetch, isLoading } = useBrandContext();
  const [isHovered, setIsHovered] = useState(false);

  const config = statusConfig[syncStatus];

  const handleClick = async () => {
    if (!isLoading) {
      await refetch();
    }
  };

  return (
    <div className="relative">
      <motion.button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "outline-none rounded-full",
          className
        )}
        whileTap={{ scale: 0.95 }}
        transition={springs.snappy}
        aria-label={`Sync status: ${config.label}. Click to refresh.`}
      >
        <Badge
          variant={config.variant}
          className="text-[10px] cursor-pointer"
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full mr-1.5",
              config.dotClass
            )}
          />
          {config.label}
          {isLoading && (
            <RefreshCw className="w-3 h-3 ml-1.5 animate-spin" />
          )}
        </Badge>
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && lastSync && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={springs.snappy}
            className={cn(
              "absolute top-full right-0 mt-2 z-50",
              "px-2 py-1 rounded-md",
              "bg-popover border border-border shadow-lg",
              "text-[10px] text-muted-foreground whitespace-nowrap"
            )}
          >
            Last synced: {formatRelativeTime(lastSync)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
