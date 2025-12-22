"use client";

/**
 * Screen 6 - Insights
 *
 * Dashboard for drift signals, usage analytics,
 * top questions, and change logs.
 *
 * Features:
 * - Drift signals with severity indicators
 * - Usage analytics with period selector
 * - Top questions from Ask Brand
 * - Template adoption metrics
 * - Audit trail with filtering and export
 */
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  DriftPanel,
  UsageAnalytics,
  TopQuestions,
  TemplateMetrics,
  AuditTrail,
} from "@/components/insights";
import { fadeVariants, staggerContainer, staggerItem, transitions } from "@/lib/motion";
import { initializeInsightsData } from "@/lib/mockAnalytics";

/**
 * Inner component that uses useSearchParams
 */
function InsightsContent() {
  const searchParams = useSearchParams();
  const [autoRunDrift, setAutoRunDrift] = useState(false);

  // Initialize mock data on mount
  useEffect(() => {
    initializeInsightsData();

    // Check for action query param to auto-trigger drift check
    const action = searchParams.get("action");
    if (action === "drift-check") {
      setAutoRunDrift(true);
    }
  }, [searchParams]);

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
        <h1 className="text-2xl font-light mb-3">Insights</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          What we changed and why - usage, drift, and audit logs.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[900px] space-y-6"
      >
        {/* Top row: Drift Signals and Usage Analytics */}
        <motion.div
          variants={staggerItem}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <DriftPanel autoRun={autoRunDrift} />
          <UsageAnalytics />
        </motion.div>

        {/* Middle row: Top Questions and Template Metrics */}
        <motion.div
          variants={staggerItem}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <TopQuestions limit={10} />
          <TemplateMetrics limit={5} />
        </motion.div>

        {/* Bottom: Audit Trail (full width) */}
        <motion.div variants={staggerItem}>
          <AuditTrail initialLimit={10} />
        </motion.div>
      </motion.div>
    </main>
  );
}

/**
 * Page wrapper with Suspense boundary for useSearchParams
 */
export default function InsightsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <InsightsContent />
    </Suspense>
  );
}
