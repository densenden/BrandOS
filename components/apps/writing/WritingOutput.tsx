"use client";

/**
 * WritingOutput Component
 *
 * Output panel for the Brand-Safe Writing app.
 * Displays improved content with copy and apply actions.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, ArrowRight, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fadeVariants, transitions, springs } from "@/lib/motion";

interface WritingOutputProps {
  /** Original content */
  originalContent: string;
  /** Improved content from AI */
  improvedContent: string;
  /** Apply improved content to input */
  onApplyChanges: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Simple diff display showing changes
 */
function DiffView({
  original,
  improved,
}: {
  original: string;
  improved: string;
}) {
  const originalLines = original.split("\n");
  const improvedLines = improved.split("\n");

  return (
    <div className="space-y-2 text-sm">
      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-red-600 dark:text-red-400">
            Original
          </span>
        </div>
        <div className="text-red-700 dark:text-red-300 whitespace-pre-wrap">
          {originalLines.slice(0, 5).join("\n")}
          {originalLines.length > 5 && (
            <span className="text-red-500/60">
              {"\n"}... and {originalLines.length - 5} more lines
            </span>
          )}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-green-600 dark:text-green-400">
            Improved
          </span>
        </div>
        <div className="text-green-700 dark:text-green-300 whitespace-pre-wrap">
          {improvedLines.slice(0, 5).join("\n")}
          {improvedLines.length > 5 && (
            <span className="text-green-500/60">
              {"\n"}... and {improvedLines.length - 5} more lines
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * WritingOutput Component
 *
 * Displays AI-improved content with actions.
 */
export function WritingOutput({
  originalContent,
  improvedContent,
  onApplyChanges,
  className,
}: WritingOutputProps) {
  const [copied, setCopied] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  const hasContent = improvedContent.trim().length > 0;

  /**
   * Copy improved content to clipboard
   */
  const handleCopy = async () => {
    if (!hasContent) return;

    try {
      await navigator.clipboard.writeText(improvedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  if (!hasContent) {
    return (
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className={cn(
          "flex flex-col items-center justify-center h-full min-h-[200px]",
          "glass-primary rounded-xl p-8",
          className
        )}
      >
        <div className="text-center text-muted-foreground">
          <p className="text-sm mb-2">Improved content will appear here</p>
          <p className="text-xs">
            Write your content and click &quot;Improve Content&quot;
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={fadeVariants}
      initial="hidden"
      animate="visible"
      transition={transitions.smooth}
      className={cn("flex flex-col h-full", className)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-foreground">Improved Content</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDiff(!showDiff)}
          className="text-xs"
        >
          <GitCompare className="w-3.5 h-3.5 mr-1.5" />
          {showDiff ? "Hide Diff" : "Show Diff"}
        </Button>
      </div>

      {/* Content display */}
      <div className="flex-1 min-h-[200px]">
        <AnimatePresence mode="wait">
          {showDiff ? (
            <motion.div
              key="diff"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transitions.fast}
              className="h-full"
            >
              <DiffView original={originalContent} improved={improvedContent} />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transitions.fast}
              className={cn(
                "h-full p-4 rounded-xl",
                "glass-primary",
                "overflow-auto"
              )}
            >
              <div className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                {improvedContent}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 mt-4">
        <Button
          variant="outline"
          onClick={handleCopy}
          className="flex-1"
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={springs.snappy}
                className="flex items-center"
              >
                <Check className="w-4 h-4 mr-2 text-green-600" />
                Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={springs.snappy}
                className="flex items-center"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy to Clipboard
              </motion.span>
            )}
          </AnimatePresence>
        </Button>

        <Button onClick={onApplyChanges}>
          <ArrowRight className="w-4 h-4 mr-2" />
          Apply Changes
        </Button>
      </div>
    </motion.div>
  );
}
