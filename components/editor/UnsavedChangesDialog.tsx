"use client";

/**
 * UnsavedChangesDialog Component
 *
 * Confirmation dialog when user attempts to close editor with unsaved changes.
 */
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { scaleVariants, springs } from "@/lib/motion";

interface UnsavedChangesDialogProps {
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Callback to continue editing */
  onKeepEditing: () => void;
  /** Callback to discard changes */
  onDiscard: () => void;
}

/**
 * UnsavedChangesDialog - Prevents accidental data loss.
 */
export function UnsavedChangesDialog({
  isOpen,
  onKeepEditing,
  onDiscard,
}: UnsavedChangesDialogProps) {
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
            onClick={onKeepEditing}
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
              Unsaved Changes
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              You have unsaved changes. Discard and close?
            </p>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={onKeepEditing}>
                Keep Editing
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={onDiscard}
              >
                Discard Changes
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
