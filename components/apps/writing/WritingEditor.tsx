"use client";

/**
 * WritingEditor Component
 *
 * Input panel for the Brand-Safe Writing app.
 * Large textarea with improve and clear buttons.
 */

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { fadeVariants, transitions } from "@/lib/motion";

interface WritingEditorProps {
  /** Current content value */
  content: string;
  /** Content change handler */
  onContentChange: (content: string) => void;
  /** Trigger content improvement */
  onImprove: () => void;
  /** Clear all content */
  onClear: () => void;
  /** Whether AI is processing */
  isLoading: boolean;
  /** Error message to display */
  error: string | null;
  /** Additional CSS classes */
  className?: string;
}

/**
 * WritingEditor Component
 *
 * Provides a textarea for content input with action buttons.
 */
export function WritingEditor({
  content,
  onContentChange,
  onImprove,
  onClear,
  isLoading,
  error,
  className,
}: WritingEditorProps) {
  const hasContent = content.trim().length > 0;

  return (
    <motion.div
      variants={fadeVariants}
      initial="hidden"
      animate="visible"
      transition={transitions.smooth}
      className={cn(
        "flex flex-col h-full",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-foreground">Your Content</h2>
        <span className="text-xs text-muted-foreground">
          {content.length} characters
        </span>
      </div>

      {/* Textarea */}
      <div className="relative flex-1 min-h-[200px]">
        <textarea
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="Paste or write your content here..."
          disabled={isLoading}
          className={cn(
            "w-full h-full min-h-[200px] p-4 rounded-xl",
            "glass-primary",
            "text-sm text-foreground placeholder:text-muted-foreground/50",
            "resize-none",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary/40",
            "transition-all duration-150",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          aria-label="Content to improve"
        />

        {/* Loading overlay */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "absolute inset-0 flex items-center justify-center",
              "bg-background/50 backdrop-blur-sm rounded-xl"
            )}
          >
            <div className="flex items-center gap-2">
              <Spinner size="md" />
              <span className="text-sm text-muted-foreground">
                Improving content...
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
        >
          <p className="text-sm text-destructive">{error}</p>
        </motion.div>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-3 mt-4">
        <Button
          onClick={onImprove}
          disabled={!hasContent || isLoading}
          className="flex-1"
        >
          {isLoading ? (
            <>
              <Spinner size="sm" className="mr-2" />
              Processing...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Improve Content
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onClear}
          disabled={!hasContent || isLoading}
          aria-label="Clear content"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
