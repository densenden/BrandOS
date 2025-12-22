"use client";

/**
 * ChangeSummaryDialog Component
 *
 * Dialog that appears when saving changes, requiring:
 * - Change summary (minimum 10 characters)
 * - Impact preview showing affected apps and rulesets
 */
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getImpactItems } from "@/lib/mockData";
import { scaleVariants, springs } from "@/lib/motion";

interface ChangeSummaryDialogProps {
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Callback when dialog should close */
  onClose: () => void;
  /** Callback when save is confirmed with summary */
  onSave: (summary: string) => void;
  /** Filename of the document being saved */
  filename: string;
}

const MIN_SUMMARY_LENGTH = 10;

/**
 * ChangeSummaryDialog - Requires change summary before saving.
 */
export function ChangeSummaryDialog({
  isOpen,
  onClose,
  onSave,
  filename,
}: ChangeSummaryDialogProps) {
  const [summary, setSummary] = useState("");

  /**
   * Get impact items for the document
   */
  const impact = getImpactItems(filename);
  const totalImpacted = impact.apps.length + impact.rulesets.length;

  /**
   * Handle save
   */
  const handleSave = useCallback(() => {
    if (summary.length >= MIN_SUMMARY_LENGTH) {
      onSave(summary);
      setSummary("");
    }
  }, [summary, onSave]);

  /**
   * Handle cancel
   */
  const handleCancel = useCallback(() => {
    setSummary("");
    onClose();
  }, [onClose]);

  /**
   * Check if summary is valid
   */
  const isValid = summary.length >= MIN_SUMMARY_LENGTH;

  /**
   * Get status color
   */
  const getStatusColor = (status: string): string => {
    switch (status) {
      case "synced":
      case "compiled":
        return "text-green-600 dark:text-green-400";
      case "needs-review":
      case "stale":
        return "text-yellow-600 dark:text-yellow-400";
      case "error":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60"
            onClick={handleCancel}
          />

          {/* Dialog */}
          <motion.div
            variants={scaleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={springs.smooth}
            className={cn(
              "fixed left-1/2 top-1/2 z-50",
              "w-full max-w-md",
              "-translate-x-1/2 -translate-y-1/2",
              "glass-light rounded-lg shadow-lg",
              "p-6"
            )}
          >
            <h3 className="text-lg font-medium text-foreground mb-4">
              Save Changes
            </h3>

            {/* Summary input */}
            <div className="mb-4">
              <label
                htmlFor="change-summary"
                className="block text-sm text-muted-foreground mb-2"
              >
                Describe what changed and why
              </label>
              <textarea
                id="change-summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="e.g., Updated tone guidelines for social media..."
                className={cn(
                  "w-full h-24 p-3",
                  "text-sm text-foreground",
                  "bg-background/50 border border-border/50 rounded-lg",
                  "placeholder:text-muted-foreground/50",
                  "focus:outline-none focus:ring-2 focus:ring-ring",
                  "resize-none"
                )}
                autoFocus
              />
              <p className="text-xs text-muted-foreground/70 mt-1">
                {summary.length}/{MIN_SUMMARY_LENGTH} characters minimum
              </p>
            </div>

            {/* Impact preview */}
            {totalImpacted > 0 && (
              <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  {totalImpacted >= 2 && (
                    <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                  )}
                  <span className="text-sm font-medium text-foreground">
                    Impact Preview
                  </span>
                  {totalImpacted >= 2 && (
                    <Badge variant="secondary" className="text-[10px]">
                      Affects {totalImpacted} items
                    </Badge>
                  )}
                </div>

                {/* Affected apps */}
                {impact.apps.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-muted-foreground mb-1">Apps:</p>
                    <div className="flex flex-wrap gap-1">
                      {impact.apps.map((app) => (
                        <Badge
                          key={app.id}
                          variant="outline"
                          className="text-[10px]"
                        >
                          <span className={cn("mr-1", getStatusColor(app.status))}>
                            {"\u2022"}
                          </span>
                          {app.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Affected rulesets */}
                {impact.rulesets.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Rulesets:</p>
                    <div className="flex flex-wrap gap-1">
                      {impact.rulesets.map((ruleset) => (
                        <Badge
                          key={ruleset.id}
                          variant="outline"
                          className="text-[10px]"
                        >
                          <span className={cn("mr-1", getStatusColor(ruleset.status))}>
                            {"\u2022"}
                          </span>
                          {ruleset.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={!isValid}
                className={cn(!isValid && "opacity-50 cursor-not-allowed")}
              >
                Save & Update
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
