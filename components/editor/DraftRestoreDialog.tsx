"use client";

/**
 * DraftRestoreDialog Component
 *
 * Prompt that appears when opening a document with an existing draft.
 */
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { formatTimestamp } from "@/lib/mockData";
import { scaleVariants, springs } from "@/lib/motion";

interface DraftRestoreDialogProps {
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Timestamp when the draft was saved */
  timestamp: Date | null;
  /** Callback to restore the draft */
  onRestore: () => void;
  /** Callback to discard the draft */
  onDiscard: () => void;
}

/**
 * DraftRestoreDialog - Offers to restore unsaved draft.
 */
export function DraftRestoreDialog({
  isOpen,
  timestamp,
  onRestore,
  onDiscard,
}: DraftRestoreDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60"
            onClick={onDiscard}
          />

          {/* Dialog */}
          <motion.div
            variants={scaleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={springs.smooth}
            className={cn(
              "fixed left-1/2 top-1/2 z-[60]",
              "w-full max-w-sm",
              "-translate-x-1/2 -translate-y-1/2",
              "glass-light rounded-lg shadow-lg",
              "p-6"
            )}
          >
            <h3 className="text-lg font-medium text-foreground mb-2">
              Restore Draft?
            </h3>
            <p className="text-sm text-muted-foreground mb-1">
              An unsaved draft was found from:
            </p>
            <p className="text-sm font-medium text-foreground mb-6">
              {timestamp ? formatTimestamp(timestamp) : "Unknown time"}
            </p>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={onDiscard}>
                Discard Draft
              </Button>
              <Button size="sm" onClick={onRestore}>
                Restore Draft
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
