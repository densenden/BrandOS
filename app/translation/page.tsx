"use client";

/**
 * Screen 3 - Translation Layer
 *
 * Module cards for derived rulesets:
 * Tone Ruleset, Visual Ruleset, Prompt Library Specs, Template Tokens
 *
 * Features:
 * - Section header with description
 * - Clickable module cards that open RulesetDetailModal
 * - Recompile button on each card
 * - Status indicators: compiled (green), stale (yellow), error (red)
 * - Impact Graph visualization toggle
 * - App sync status section
 */
import React, { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileCode,
  Clock,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  RefreshCw,
  GitBranch,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImpactGraph, RulesetDetailModal, AppSyncStatusList } from "@/components/translation";
import { mockRulesets, formatTimestamp, coreApps } from "@/lib/mockData";
import { mockAppSyncData, simulateCompilation } from "@/lib/mockCompiledRulesets";
import { fadeVariants, staggerContainer, staggerItem, transitions, springs, cardHoverVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { RulesetStatus } from "@/types";

/**
 * Status configuration for rulesets
 */
const statusConfig: Record<
  RulesetStatus,
  {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    variant: "default" | "secondary" | "destructive" | "outline";
    colorClass: string;
  }
> = {
  compiled: {
    icon: CheckCircle,
    label: "Compiled",
    variant: "outline",
    colorClass: "text-green-600 dark:text-green-400",
  },
  stale: {
    icon: AlertTriangle,
    label: "Stale",
    variant: "secondary",
    colorClass: "text-yellow-600 dark:text-yellow-400",
  },
  error: {
    icon: AlertCircle,
    label: "Error",
    variant: "destructive",
    colorClass: "text-red-600 dark:text-red-400",
  },
};

function TranslationPageContent() {
  const searchParams = useSearchParams();
  const [selectedRulesetId, setSelectedRulesetId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showImpactGraph, setShowImpactGraph] = useState(false);
  const [compilingRulesets, setCompilingRulesets] = useState<Set<string>>(new Set());
  const [highlightedDocument, setHighlightedDocument] = useState<string | null>(null);

  /**
   * Handle edited param from return navigation
   */
  useEffect(() => {
    const edited = searchParams.get("edited");
    if (edited) {
      // Auto-expand Impact Graph to show the highlight
      setShowImpactGraph(true);
      setHighlightedDocument(edited);
      // Clean up URL
      window.history.replaceState(null, "", "/translation");
      // Clear highlight after 5 seconds
      const timer = setTimeout(() => {
        setHighlightedDocument(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  // Get count of stale apps for notification
  const staleAppsCount = Object.values(mockAppSyncData).filter(
    (app) => app.syncStatus === "stale"
  ).length;

  /**
   * Open ruleset detail modal
   */
  const openRulesetModal = useCallback((rulesetId: string) => {
    setSelectedRulesetId(rulesetId);
    setIsModalOpen(true);
  }, []);

  /**
   * Close ruleset detail modal
   */
  const closeRulesetModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedRulesetId(null), 300);
  }, []);

  /**
   * Handle recompile from card
   */
  const handleRecompileFromCard = useCallback(
    async (rulesetId: string, event: React.MouseEvent) => {
      event.stopPropagation();
      setCompilingRulesets((prev) => new Set(prev).add(rulesetId));

      try {
        const response = await fetch("/api/translation/compile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rulesetId }),
        });

        if (!response.ok) {
          throw new Error("Compilation failed");
        }

        // Force re-render by updating local state
        // In production, this would trigger a data refetch
      } catch (error) {
        console.error("Compilation error:", error);
      } finally {
        setCompilingRulesets((prev) => {
          const next = new Set(prev);
          next.delete(rulesetId);
          return next;
        });
      }
    },
    []
  );

  /**
   * Handle recompile from modal
   */
  const handleRecompileFromModal = useCallback(async (rulesetId: string) => {
    setCompilingRulesets((prev) => new Set(prev).add(rulesetId));

    try {
      const response = await fetch("/api/translation/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rulesetId }),
      });

      if (!response.ok) {
        throw new Error("Compilation failed");
      }
    } catch (error) {
      console.error("Compilation error:", error);
    } finally {
      setCompilingRulesets((prev) => {
        const next = new Set(prev);
        next.delete(rulesetId);
        return next;
      });
    }
  }, []);

  /**
   * Handle app sync
   */
  const handleAppSync = useCallback(async (appId: string) => {
    // Simulate sync delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    // Update mock data
    if (mockAppSyncData[appId]) {
      mockAppSyncData[appId] = {
        ...mockAppSyncData[appId],
        syncStatus: "synced",
        lastSynced: new Date(),
      };
    }
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center py-8 px-4 md:px-8">
      {/* Header */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="text-center mb-8 max-w-lg"
      >
        <h1 className="text-2xl font-light mb-3">Translation Layer</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Where brand becomes executable rules.
        </p>
      </motion.div>

      {/* Module Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        {mockRulesets.map((ruleset) => {
          const status = statusConfig[ruleset.status];
          const StatusIcon = status.icon;
          const isCompiling = compilingRulesets.has(ruleset.id);

          return (
            <motion.div key={ruleset.id} variants={staggerItem}>
              <motion.div
                variants={cardHoverVariants}
                initial="rest"
                whileHover="hover"
                transition={transitions.fast}
                onClick={() => openRulesetModal(ruleset.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openRulesetModal(ruleset.id);
                  }
                }}
                role="button"
                tabIndex={0}
                className={cn(
                  "glass-primary rounded-xl p-4 w-full text-left cursor-pointer",
                  "transition-[border-color] duration-150",
                  "hover:border-primary/40",
                  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  "outline-none",
                  "relative overflow-hidden"
                )}
              >
                {/* Shimmer overlay during compilation */}
                {isCompiling && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                )}

                {/* Header row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileCode className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-foreground">
                        {ruleset.name}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {ruleset.type}
                      </span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <Badge variant={status.variant} className="text-[10px]">
                    <StatusIcon className={cn("w-3 h-3 mr-1", status.colorClass)} />
                    {status.label}
                  </Badge>
                </div>

                {/* Source documents */}
                <div className="mb-3">
                  <span className="text-[10px] text-muted-foreground/70 block mb-1.5">
                    Source Documents
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {ruleset.sourceDocuments.map((doc) => (
                      <Badge
                        key={doc}
                        variant="outline"
                        className="text-[10px] px-1.5 py-0 font-mono"
                      >
                        {doc}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Footer row */}
                <div className="flex items-center justify-between">
                  {/* Last compiled */}
                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/70">
                    <Clock className="w-3 h-3" />
                    <span>
                      {ruleset.lastCompiled
                        ? `Compiled ${formatTimestamp(ruleset.lastCompiled)}`
                        : "Never compiled"}
                    </span>
                  </div>

                  {/* Recompile button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleRecompileFromCard(ruleset.id, e)}
                    disabled={isCompiling}
                    className="h-6 text-[10px] px-2 -mr-1"
                  >
                    <RefreshCw
                      className={cn(
                        "w-3 h-3 mr-1",
                        isCompiling && "animate-spin"
                      )}
                    />
                    {isCompiling ? "Compiling..." : "Recompile"}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Impact Graph Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...transitions.smooth, delay: 0.2 }}
        className="w-full max-w-[800px] mb-6"
      >
        <Button
          variant="outline"
          onClick={() => setShowImpactGraph(!showImpactGraph)}
          className="w-full justify-between h-11"
        >
          <span className="flex items-center gap-2">
            <GitBranch className="w-4 h-4" />
            <span className="text-sm">Impact Graph</span>
            <span className="text-xs text-muted-foreground">
              Visualize dependencies
            </span>
          </span>
          {showImpactGraph ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </Button>
      </motion.div>

      {/* Impact Graph Section */}
      <AnimatePresence>
        {showImpactGraph && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={springs.smooth}
            className="w-full max-w-[800px] overflow-hidden mb-8"
          >
            <div className="glass-secondary rounded-xl p-6">
              <h2 className="text-sm font-medium text-foreground mb-4">
                Dependency Flow
              </h2>
              <ImpactGraph
                onRulesetClick={openRulesetModal}
                highlightedDocument={highlightedDocument}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* App Sync Status Section */}
      {staleAppsCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transitions.smooth, delay: 0.3 }}
          className="w-full max-w-[800px]"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-foreground">
              App Sync Status
            </h2>
            <Badge variant="secondary" className="text-[10px]">
              {staleAppsCount} app{staleAppsCount !== 1 ? "s" : ""} need sync
            </Badge>
          </div>
          <AppSyncStatusList
            apps={coreApps.map((app) => ({ id: app.id, name: app.name }))}
            onSync={handleAppSync}
          />
        </motion.div>
      )}

      {/* Ruleset Detail Modal */}
      <RulesetDetailModal
        rulesetId={selectedRulesetId}
        isOpen={isModalOpen}
        onClose={closeRulesetModal}
        onRecompile={handleRecompileFromModal}
      />
    </main>
  );
}

export default function TranslationPage() {
  return (
    <Suspense fallback={<TranslationPageSkeleton />}>
      <TranslationPageContent />
    </Suspense>
  );
}

function TranslationPageSkeleton() {
  return (
    <main className="min-h-screen flex flex-col items-center py-8 px-4 md:px-8">
      <div className="text-center mb-8 max-w-lg">
        <h1 className="text-2xl font-light mb-3">Translation Layer</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Where brand becomes executable rules.
        </p>
      </div>
      <div className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-primary rounded-xl p-4 h-32 animate-pulse" />
        ))}
      </div>
    </main>
  );
}
