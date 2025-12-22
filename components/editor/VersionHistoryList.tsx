"use client";

/**
 * VersionHistoryList Component
 *
 * Scrollable list of all versions for a document.
 * - Newest first
 * - Version number, author, timestamp, summary
 * - Actions: View, Compare, Restore
 */
import React from "react";
import { motion } from "framer-motion";
import { Eye, GitCompare, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatTimestamp } from "@/lib/mockData";
import { staggerContainer, staggerItem } from "@/lib/motion";
import type { DocumentVersion } from "@/types";

interface VersionHistoryListProps {
  /** Array of versions, newest first */
  versions: DocumentVersion[];
  /** Currently selected version for viewing */
  selectedVersion: DocumentVersion | null;
  /** Callback when version is selected for viewing */
  onSelect: (version: DocumentVersion) => void;
  /** Callback when compare is requested */
  onCompare: (version: DocumentVersion) => void;
  /** Callback when restore is requested */
  onRestore: (version: DocumentVersion) => void;
}

/**
 * VersionHistoryList - Displays version history with actions.
 */
export function VersionHistoryList({
  versions,
  selectedVersion,
  onSelect,
  onCompare,
  onRestore,
}: VersionHistoryListProps) {
  if (versions.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-sm text-muted-foreground">No version history available</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full overflow-y-auto space-y-2"
    >
      {versions.map((version, index) => {
        const isCurrent = index === 0;
        const isSelected = selectedVersion?.id === version.id;

        return (
          <motion.div
            key={version.id}
            variants={staggerItem}
            className={cn(
              "glass-primary rounded-lg p-4",
              "transition-colors duration-150",
              isSelected && "ring-2 ring-primary/50"
            )}
          >
            {/* Header row */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-[10px] px-1.5 py-0 font-mono"
                >
                  {version.versionNumber}
                </Badge>
                {isCurrent && (
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                    Current
                  </Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {formatTimestamp(version.createdAt)}
              </span>
            </div>

            {/* Author */}
            <p className="text-xs text-muted-foreground mb-1">
              by {version.author}
            </p>

            {/* Change summary */}
            <p className="text-sm text-foreground line-clamp-2 mb-3">
              {version.changeSummary}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7"
                onClick={() => onSelect(version)}
              >
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>

              {!isCurrent && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs h-7"
                    onClick={() => onCompare(version)}
                  >
                    <GitCompare className="w-3 h-3 mr-1" />
                    Compare
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs h-7"
                    onClick={() => onRestore(version)}
                  >
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Restore
                  </Button>
                </>
              )}
            </div>

            {/* Expanded view when selected */}
            {isSelected && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-border/50"
              >
                <p className="text-xs text-muted-foreground mb-2">
                  Version content preview:
                </p>
                <pre
                  className={cn(
                    "text-xs font-mono",
                    "bg-muted/30 rounded-lg p-3",
                    "max-h-[200px] overflow-auto",
                    "whitespace-pre-wrap break-words"
                  )}
                >
                  {version.content.slice(0, 500)}
                  {version.content.length > 500 && "..."}
                </pre>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
