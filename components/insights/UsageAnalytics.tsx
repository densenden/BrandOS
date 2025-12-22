"use client";

/**
 * UsageAnalytics Component
 *
 * Displays document views/edits and app usage metrics
 * with CSS-based horizontal bar charts and period selector.
 */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart2, FileText, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, springs } from "@/lib/motion";
import { getUsageAnalytics, generateUsageAnalytics } from "@/lib/mockAnalytics";
import type { UsageAnalytics as UsageAnalyticsType } from "@/types";

type Period = "7d" | "30d" | "90d";

interface UsageAnalyticsProps {
  /** Initial period to display */
  initialPeriod?: Period;
}

/**
 * Period labels for display
 */
const periodLabels: Record<Period, string> = {
  "7d": "7 days",
  "30d": "30 days",
  "90d": "90 days",
};

/**
 * Animated bar component
 */
function AnalyticsBar({
  label,
  value,
  maxValue,
  delay = 0,
}: {
  label: string;
  value: number;
  maxValue: number;
  delay?: number;
}) {
  const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] text-muted-foreground w-24 truncate flex-shrink-0">
        {label}
      </span>
      <div className="flex-1 h-5 bg-primary/10 rounded-sm overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ ...springs.snappy, delay }}
          className="h-full bg-primary/60 rounded-sm"
        />
      </div>
      <span className="text-[11px] font-medium text-foreground w-12 text-right tabular-nums">
        {value.toLocaleString()}
      </span>
    </div>
  );
}

export function UsageAnalytics({ initialPeriod = "7d" }: UsageAnalyticsProps) {
  const [period, setPeriod] = useState<Period>(initialPeriod);
  const [analytics, setAnalytics] = useState<UsageAnalyticsType | null>(null);

  // Load analytics data when period changes
  useEffect(() => {
    // Use client-side only to avoid hydration issues
    if (typeof window !== "undefined") {
      const data = getUsageAnalytics(period);
      setAnalytics(data);
    }
  }, [period]);

  // Get max values for scaling bars
  const maxDocViews = analytics
    ? Math.max(...analytics.documentMetrics.map((d) => d.views))
    : 100;
  const maxAppQueries = analytics
    ? Math.max(...analytics.appMetrics.map((a) => a.queries))
    : 100;

  return (
    <div className="glass-primary rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-medium text-foreground">Usage Analytics</h3>
        </div>

        {/* Period Toggle */}
        <div className="flex gap-1">
          {(["7d", "30d", "90d"] as Period[]).map((p) => (
            <Button
              key={p}
              variant={period === p ? "default" : "outline"}
              size="sm"
              onClick={() => setPeriod(p)}
              className="text-[10px] h-6 px-2"
            >
              {p}
            </Button>
          ))}
        </div>
      </div>

      {analytics ? (
        <motion.div
          key={period}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          {/* Document Metrics */}
          <motion.div variants={staggerItem}>
            <div className="flex items-center gap-1.5 mb-2">
              <FileText className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">
                Document Activity
              </span>
            </div>
            <div className="space-y-1.5">
              {analytics.documentMetrics.map((doc, idx) => (
                <AnalyticsBar
                  key={doc.documentId}
                  label={doc.documentName}
                  value={doc.views}
                  maxValue={maxDocViews}
                  delay={idx * 0.05}
                />
              ))}
            </div>
            <div className="mt-2 text-[10px] text-muted-foreground/70">
              {analytics.documentMetrics.reduce((sum, d) => sum + d.edits, 0)} edits |{" "}
              {analytics.versionsCreated} versions created in {periodLabels[period]}
            </div>
          </motion.div>

          {/* App Metrics */}
          <motion.div variants={staggerItem}>
            <div className="flex items-center gap-1.5 mb-2">
              <Layers className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">
                App Usage
              </span>
            </div>
            <div className="space-y-1.5">
              {analytics.appMetrics.map((app, idx) => (
                <AnalyticsBar
                  key={app.appId}
                  label={app.appName}
                  value={app.queries}
                  maxValue={maxAppQueries}
                  delay={idx * 0.05 + 0.25}
                />
              ))}
            </div>
            <div className="mt-2 text-[10px] text-muted-foreground/70">
              {analytics.appMetrics.reduce((sum, a) => sum + a.queries, 0).toLocaleString()}{" "}
              total queries in {periodLabels[period]}
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <div className="flex items-center justify-center py-8">
          <span className="text-xs text-muted-foreground">Loading analytics...</span>
        </div>
      )}
    </div>
  );
}
