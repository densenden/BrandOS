"use client";

/**
 * VersionDiffView Component
 *
 * Side-by-side comparison of two versions.
 * - Desktop: two columns
 * - Mobile: stacked
 * - Additions in green, deletions in red
 */
import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { computeLineDiff, getDiffSummary, type DiffLine } from "@/lib/mockData";
import { slideUpVariants, springs } from "@/lib/motion";
import type { DocumentVersion } from "@/types";

interface VersionDiffViewProps {
  /** Older version (left side) */
  oldVersion: DocumentVersion;
  /** Newer version (right side) */
  newVersion: DocumentVersion;
  /** Callback to close diff view */
  onClose: () => void;
}

/**
 * DiffLineComponent - Renders a single diff line with highlighting.
 */
function DiffLineComponent({ line }: { line: DiffLine }) {
  const bgColor = {
    added: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200",
    removed: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200",
    unchanged: "",
  };

  const prefix = {
    added: "+",
    removed: "-",
    unchanged: " ",
  };

  return (
    <div
      className={cn(
        "flex font-mono text-xs leading-relaxed",
        bgColor[line.type]
      )}
    >
      <span className="w-8 flex-shrink-0 text-right pr-2 text-muted-foreground select-none">
        {line.lineNumber}
      </span>
      <span className="w-4 flex-shrink-0 text-center select-none">
        {prefix[line.type]}
      </span>
      <span className="flex-1 whitespace-pre-wrap break-words pr-2">
        {line.content || " "}
      </span>
    </div>
  );
}

/**
 * VersionDiffView - Displays diff between two versions.
 */
export function VersionDiffView({
  oldVersion,
  newVersion,
  onClose,
}: VersionDiffViewProps) {
  /**
   * Compute diff between versions
   */
  const diff = useMemo(() => {
    return computeLineDiff(oldVersion.content, newVersion.content);
  }, [oldVersion.content, newVersion.content]);

  /**
   * Get diff summary
   */
  const summary = useMemo(() => {
    return getDiffSummary(diff);
  }, [diff]);

  return (
    <motion.div
      variants={slideUpVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={springs.smooth}
      className="h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-medium text-foreground">
            Comparing {oldVersion.versionNumber} to {newVersion.versionNumber}
          </h3>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="text-[10px] px-1.5 py-0 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800"
            >
              +{summary.additions} lines
            </Badge>
            <Badge
              variant="outline"
              className="text-[10px] px-1.5 py-0 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800"
            >
              -{summary.deletions} lines
            </Badge>
          </div>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Diff content */}
      <div className="flex-1 overflow-auto">
        {/* Desktop: side-by-side */}
        <div className="hidden md:grid md:grid-cols-2 gap-4">
          {/* Old version */}
          <div className="border border-border/50 rounded-lg overflow-hidden">
            <div className="bg-muted/30 px-4 py-2 border-b border-border/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {oldVersion.versionNumber}
                </span>
                <span className="text-xs text-muted-foreground">
                  {oldVersion.author}
                </span>
              </div>
            </div>
            <div className="bg-background/50 p-2 overflow-auto max-h-[50vh]">
              {diff
                .filter((line) => line.type !== "added")
                .map((line, index) => (
                  <DiffLineComponent key={`old-${index}`} line={line} />
                ))}
            </div>
          </div>

          {/* New version */}
          <div className="border border-border/50 rounded-lg overflow-hidden">
            <div className="bg-muted/30 px-4 py-2 border-b border-border/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {newVersion.versionNumber}
                </span>
                <span className="text-xs text-muted-foreground">
                  {newVersion.author}
                </span>
              </div>
            </div>
            <div className="bg-background/50 p-2 overflow-auto max-h-[50vh]">
              {diff
                .filter((line) => line.type !== "removed")
                .map((line, index) => (
                  <DiffLineComponent key={`new-${index}`} line={line} />
                ))}
            </div>
          </div>
        </div>

        {/* Mobile: unified diff */}
        <div className="md:hidden border border-border/50 rounded-lg overflow-hidden">
          <div className="bg-muted/30 px-4 py-2 border-b border-border/50">
            <span className="text-xs font-medium text-muted-foreground">
              Unified Diff
            </span>
          </div>
          <div className="bg-background/50 p-2 overflow-auto max-h-[60vh]">
            {diff.map((line, index) => (
              <DiffLineComponent key={`unified-${index}`} line={line} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
