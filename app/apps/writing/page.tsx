"use client";

/**
 * Brand-Safe Writing App Page
 *
 * Two-column layout for content improvement:
 * - Left: Input editor
 * - Right: Improved output with alignment score
 *
 * Mobile: Stacked vertically
 */

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandContextProvider } from "@/contexts/BrandContext";
import { SyncStatusBadge } from "@/components/apps/SyncStatusBadge";
import {
  WritingEditor,
  WritingOutput,
  AlignmentScore,
  SuggestionsPanel,
} from "@/components/apps/writing";
import { useWritingAssistant } from "@/hooks/useWritingAssistant";
import { cn } from "@/lib/utils";
import { fadeVariants, transitions, staggerContainer, staggerItem } from "@/lib/motion";

/**
 * Writing app content (requires BrandContextProvider)
 */
function WritingContent() {
  const {
    content,
    improvedContent,
    alignmentScore,
    suggestions,
    isLoading,
    error,
    setContent,
    improveContent,
    applyChanges,
    clearAll,
  } = useWritingAssistant();

  return (
    <main className="min-h-screen flex flex-col py-6 px-4 md:px-8">
      {/* Header */}
      <motion.header
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="flex items-center justify-between mb-6 max-w-[1200px] mx-auto w-full"
      >
        <div className="flex items-center gap-4">
          <Link href="/apps">
            <Button variant="ghost" size="icon-sm" aria-label="Back to apps">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "w-10 h-10",
                "rounded-[22.37%]",
                "bg-primary/10",
                "flex items-center justify-center"
              )}
            >
              <PenTool className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-xl font-medium text-foreground">Brand Writing</h1>
              <p className="text-xs text-muted-foreground">
                AI-powered content improvement
              </p>
            </div>
          </div>
        </div>

        <SyncStatusBadge />
      </motion.header>

      {/* Main content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className={cn(
          "flex-1 w-full max-w-[1200px] mx-auto",
          "grid grid-cols-1 lg:grid-cols-2 gap-6"
        )}
      >
        {/* Left column - Editor */}
        <motion.div variants={staggerItem} className="flex flex-col">
          <WritingEditor
            content={content}
            onContentChange={setContent}
            onImprove={improveContent}
            onClear={clearAll}
            isLoading={isLoading}
            error={error}
            className="flex-1"
          />
        </motion.div>

        {/* Right column - Output */}
        <motion.div variants={staggerItem} className="flex flex-col gap-6">
          {/* Alignment score */}
          {alignmentScore !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={transitions.smooth}
              className="flex items-center justify-center py-4"
            >
              <AlignmentScore score={alignmentScore} size="lg" />
            </motion.div>
          )}

          {/* Output panel */}
          <WritingOutput
            originalContent={content}
            improvedContent={improvedContent}
            onApplyChanges={applyChanges}
            className="flex-1"
          />

          {/* Suggestions panel */}
          {suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transitions.smooth, delay: 0.2 }}
            >
              <SuggestionsPanel suggestions={suggestions} />
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </main>
  );
}

/**
 * Writing App Page
 *
 * Wrapped with BrandContextProvider to provide brand data.
 */
export default function WritingPage() {
  return (
    <BrandContextProvider>
      <WritingContent />
    </BrandContextProvider>
  );
}
