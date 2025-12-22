"use client";

/**
 * RulesetDetailModal Component
 *
 * Modal dialog for viewing compiled ruleset details.
 * Features three tabs: Output, Logs, and Diff.
 *
 * Features:
 * - Output tab: JSON viewer with syntax highlighting
 * - Logs tab: Compilation log entries with level icons
 * - Diff tab: Side-by-side comparison with previous compilation
 * - Recompile button with loading state
 */
import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  RefreshCw,
  Copy,
  Check,
  Info,
  AlertTriangle,
  AlertCircle,
  FileCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ModalEditor } from "@/components/modal/ModalEditor";
import { getCompiledRuleset } from "@/lib/mockCompiledRulesets";
import { mockRulesets, formatTimestamp } from "@/lib/mockData";
import { transitions, springs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { RulesetDetailTab, RulesetStatus, CompilationLogEntry } from "@/types";

interface RulesetDetailModalProps {
  /** Ruleset ID to display */
  rulesetId: string | null;
  /** Whether the modal is open */
  isOpen: boolean;
  /** Close handler */
  onClose: () => void;
  /** Recompile handler */
  onRecompile?: (rulesetId: string) => Promise<void>;
}

/**
 * Status configuration for badges
 */
const statusConfig: Record<
  RulesetStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  compiled: { label: "Compiled", variant: "outline" },
  stale: { label: "Stale", variant: "secondary" },
  error: { label: "Error", variant: "destructive" },
};

/**
 * Log level icons and colors
 */
const logLevelConfig: Record<
  CompilationLogEntry["level"],
  { icon: typeof Info; colorClass: string }
> = {
  info: { icon: Info, colorClass: "text-blue-500" },
  warn: { icon: AlertTriangle, colorClass: "text-yellow-500" },
  error: { icon: AlertCircle, colorClass: "text-red-500" },
};

/**
 * Tab animation variants
 */
const tabContentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export function RulesetDetailModal({
  rulesetId,
  isOpen,
  onClose,
  onRecompile,
}: RulesetDetailModalProps) {
  const [activeTab, setActiveTab] = useState<RulesetDetailTab>("output");
  const [isRecompiling, setIsRecompiling] = useState(false);
  const [copied, setCopied] = useState(false);

  // Get ruleset data
  const ruleset = rulesetId ? mockRulesets.find((r) => r.id === rulesetId) : null;
  const compiledData = rulesetId ? getCompiledRuleset(rulesetId) : null;

  // Reset tab when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab("output");
    }
  }, [isOpen, rulesetId]);

  /**
   * Handle recompile button click
   */
  const handleRecompile = useCallback(async () => {
    if (!rulesetId || !onRecompile) return;

    setIsRecompiling(true);
    try {
      await onRecompile(rulesetId);
    } finally {
      setIsRecompiling(false);
    }
  }, [rulesetId, onRecompile]);

  /**
   * Copy compiled output to clipboard
   */
  const handleCopy = useCallback(async () => {
    if (!compiledData?.compiledOutput) return;

    try {
      await navigator.clipboard.writeText(compiledData.compiledOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  }, [compiledData?.compiledOutput]);

  /**
   * Format log timestamp
   */
  const formatLogTime = (timestamp: Date) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  /**
   * Render the Output tab content
   */
  const renderOutputTab = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Compiled JSON Output</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 text-xs"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 mr-1.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 mr-1.5" />
              Copy
            </>
          )}
        </Button>
      </div>
      <div className="bg-secondary/5 rounded-lg border border-border overflow-hidden">
        <pre className="p-4 text-xs font-mono overflow-auto max-h-[400px] text-foreground/90">
          {compiledData?.compiledOutput || "No compiled output available"}
        </pre>
      </div>
    </div>
  );

  /**
   * Render the Logs tab content
   */
  const renderLogsTab = () => (
    <div className="space-y-3">
      <span className="text-xs text-muted-foreground block">Compilation Logs</span>
      <div className="bg-secondary/5 rounded-lg border border-border overflow-hidden max-h-[400px] overflow-y-auto">
        {compiledData?.compilationLogs && compiledData.compilationLogs.length > 0 ? (
          <div className="divide-y divide-border">
            {compiledData.compilationLogs.map((log, index) => {
              const config = logLevelConfig[log.level];
              const LogIcon = config.icon;

              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 hover:bg-muted/30 transition-colors"
                >
                  <LogIcon
                    className={cn("w-4 h-4 mt-0.5 flex-shrink-0", config.colorClass)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-foreground/90">
                      {log.message}
                    </p>
                    <span className="text-[10px] text-muted-foreground">
                      {formatLogTime(log.timestamp)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="p-4 text-xs text-muted-foreground text-center">
            No compilation logs available
          </p>
        )}
      </div>
    </div>
  );

  /**
   * Render the Diff tab content
   */
  const renderDiffTab = () => {
    if (!compiledData?.previousOutput) {
      return (
        <div className="bg-secondary/5 rounded-lg border border-border p-8 text-center">
          <FileCode className="w-8 h-8 text-muted-foreground/50 mx-auto mb-3" />
          <p className="text-xs text-muted-foreground">
            No previous compilation to compare
          </p>
          <p className="text-[10px] text-muted-foreground/70 mt-1">
            Diff will be available after recompilation
          </p>
        </div>
      );
    }

    // Parse outputs for comparison
    let previousJson: string;
    let currentJson: string;

    try {
      previousJson = compiledData.previousOutput;
      currentJson = compiledData.compiledOutput;
    } catch {
      previousJson = compiledData.previousOutput;
      currentJson = compiledData.compiledOutput;
    }

    return (
      <div className="space-y-3">
        <span className="text-xs text-muted-foreground block">
          Changes since last compilation
        </span>
        <div className="grid grid-cols-2 gap-3">
          {/* Previous version */}
          <div className="space-y-2">
            <span className="text-[10px] text-muted-foreground/70 block">
              Previous
            </span>
            <div className="bg-red-500/5 rounded-lg border border-red-500/20 overflow-hidden">
              <pre className="p-3 text-[11px] font-mono overflow-auto max-h-[350px] text-foreground/80">
                {previousJson}
              </pre>
            </div>
          </div>
          {/* Current version */}
          <div className="space-y-2">
            <span className="text-[10px] text-muted-foreground/70 block">
              Current
            </span>
            <div className="bg-green-500/5 rounded-lg border border-green-500/20 overflow-hidden">
              <pre className="p-3 text-[11px] font-mono overflow-auto max-h-[350px] text-foreground/80">
                {currentJson}
              </pre>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!ruleset) return null;

  const status = statusConfig[ruleset.status];

  return (
    <ModalEditor
      isOpen={isOpen}
      onClose={onClose}
      closeOnBackdropClick={true}
      closeOnEscape={true}
      className="max-w-[900px]"
    >
      <div className="flex flex-col h-full max-h-[80vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <FileCode className="w-5 h-5 text-accent" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-base font-medium text-foreground">
                {ruleset.name}
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted-foreground">
                  {ruleset.type}
                </span>
                <Badge variant={status.variant} className="text-[10px]">
                  {status.label}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Recompile button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleRecompile}
              disabled={isRecompiling}
              className="h-8 text-xs"
            >
              <RefreshCw
                className={cn(
                  "w-3.5 h-3.5 mr-1.5",
                  isRecompiling && "animate-spin"
                )}
              />
              {isRecompiling ? "Compiling..." : "Recompile"}
            </Button>

            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex gap-1 px-4">
            {(["output", "logs", "diff"] as RulesetDetailTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2.5 text-xs font-medium transition-colors relative",
                  activeTab === tab
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={springs.snappy}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={transitions.fast}
            >
              {activeTab === "output" && renderOutputTab()}
              {activeTab === "logs" && renderLogsTab()}
              {activeTab === "diff" && renderDiffTab()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>
              Last compiled:{" "}
              {ruleset.lastCompiled
                ? formatTimestamp(ruleset.lastCompiled)
                : "Never"}
            </span>
            <span>
              Sources: {ruleset.sourceDocuments.join(", ")}
            </span>
          </div>
        </div>
      </div>
    </ModalEditor>
  );
}
