"use client";

/**
 * DriftPanel Component
 *
 * Displays drift signals with severity indicators and
 * provides a "Run Drift Check" button to scan for brand inconsistencies.
 */
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, springs } from "@/lib/motion";
import type { DriftSignal, DriftSeverity } from "@/types";

interface DriftPanelProps {
  /** Initial drift signals to display */
  initialSignals?: DriftSignal[];
  /** Callback when drift check completes */
  onDriftCheckComplete?: (signals: DriftSignal[]) => void;
  /** Auto-run drift check on mount */
  autoRun?: boolean;
}

/**
 * Get severity styling classes
 */
function getSeverityClasses(severity: DriftSeverity): {
  dot: string;
  badge: string;
  text: string;
} {
  switch (severity) {
    case "low":
      return {
        dot: "bg-yellow-500",
        badge: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
        text: "text-yellow-600 dark:text-yellow-400",
      };
    case "medium":
      return {
        dot: "bg-orange-500",
        badge: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
        text: "text-orange-600 dark:text-orange-400",
      };
    case "high":
      return {
        dot: "bg-red-500",
        badge: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
        text: "text-red-600 dark:text-red-400",
      };
  }
}

/**
 * Format relative time for display
 */
function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return new Date(date).toLocaleDateString();
}

export function DriftPanel({
  initialSignals = [],
  onDriftCheckComplete,
  autoRun = false,
}: DriftPanelProps) {
  const [signals, setSignals] = useState<DriftSignal[]>(initialSignals);
  const [isRunning, setIsRunning] = useState(false);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);
  const [checksPerformed, setChecksPerformed] = useState<number>(0);

  /**
   * Run drift check via API
   */
  const runDriftCheck = useCallback(async () => {
    setIsRunning(true);

    try {
      const response = await fetch("/api/insights/drift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scope: "all" }),
      });

      if (!response.ok) {
        throw new Error("Drift check failed");
      }

      const result = await response.json();

      if (result.data) {
        const newSignals = result.data.signals.map((s: DriftSignal) => ({
          ...s,
          timestamp: new Date(s.timestamp),
        }));
        setSignals(newSignals);
        setLastCheck(new Date(result.data.lastCheck));
        setChecksPerformed(result.data.checksPerformed);
        onDriftCheckComplete?.(newSignals);
      }
    } catch (error) {
      console.error("Drift check error:", error);
    } finally {
      setIsRunning(false);
    }
  }, [onDriftCheckComplete]);

  // Auto-run on mount if requested
  React.useEffect(() => {
    if (autoRun && !lastCheck) {
      runDriftCheck();
    }
  }, [autoRun, lastCheck, runDriftCheck]);

  const hasSignals = signals.length > 0;

  return (
    <div className="glass-primary rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-medium text-foreground">Drift Signals</h3>
          {hasSignals && (
            <Badge
              variant="outline"
              className={cn(
                "text-[9px] px-1.5 py-0",
                signals.some(s => s.severity === "high")
                  ? "border-red-500/30 text-red-500"
                  : signals.some(s => s.severity === "medium")
                  ? "border-orange-500/30 text-orange-500"
                  : "border-yellow-500/30 text-yellow-500"
              )}
            >
              {signals.length}
            </Badge>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={runDriftCheck}
          disabled={isRunning}
          className="text-xs h-7"
        >
          {isRunning ? (
            <>
              <Loader2 className="w-3 h-3 mr-1.5 animate-spin" />
              Checking...
            </>
          ) : (
            <>
              <Activity className="w-3 h-3 mr-1.5" />
              Run Check
            </>
          )}
        </Button>
      </div>

      {/* Last check info */}
      {lastCheck && (
        <div className="text-[10px] text-muted-foreground/70 mb-3">
          Last check: {formatRelativeTime(lastCheck)} - {checksPerformed} items scanned
        </div>
      )}

      {/* Content */}
      <AnimatePresence mode="wait">
        {isRunning ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-8 text-center"
          >
            <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center mb-3">
              <Loader2 className="w-5 h-5 text-primary animate-spin" />
            </div>
            <p className="text-xs text-muted-foreground">
              Scanning apps and content for drift...
            </p>
          </motion.div>
        ) : hasSignals ? (
          <motion.div
            key="signals"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-2"
          >
            {signals.map((signal) => {
              const severity = getSeverityClasses(signal.severity);
              return (
                <motion.div
                  key={signal.id}
                  variants={staggerItem}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-lg",
                    "bg-background/50 border border-border/50"
                  )}
                >
                  {/* Severity indicator */}
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                      severity.dot
                    )}
                  />

                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-xs font-medium text-foreground">
                        {signal.source}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("text-[9px] px-1 py-0", severity.badge)}
                      >
                        {signal.severity}
                      </Badge>
                      <Badge variant="outline" className="text-[9px] px-1 py-0">
                        {signal.affectedGuideline}
                      </Badge>
                    </div>

                    {/* Message */}
                    <p className="text-xs text-muted-foreground mb-1">
                      {signal.message}
                    </p>

                    {/* Timestamp */}
                    <span className="text-[10px] text-muted-foreground/70">
                      {formatRelativeTime(signal.timestamp)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={springs.snappy}
            className="flex flex-col items-center justify-center py-8 text-center"
          >
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <h4 className="text-sm font-medium text-foreground mb-1">
              No Drift Detected
            </h4>
            <p className="text-xs text-muted-foreground">
              All apps are aligned with current brand intelligence.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
