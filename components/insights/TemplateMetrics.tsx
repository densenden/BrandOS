"use client";

/**
 * TemplateMetrics Component
 *
 * Displays top templates by usage with success rates
 * and adoption trend indicators.
 */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LayoutTemplate, TrendingUp, TrendingDown, Minus, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, springs } from "@/lib/motion";
import { getTemplateMetrics, seedTemplateMetrics } from "@/lib/mockAnalytics";
import type { TemplateMetric } from "@/types";

interface TemplateMetricsProps {
  /** Maximum number of templates to display */
  limit?: number;
}

/**
 * Trend indicator component
 */
function TrendIndicator({ trend }: { trend: TemplateMetric["trend"] }) {
  const config = {
    up: {
      icon: TrendingUp,
      className: "text-green-600 dark:text-green-400",
      label: "Trending up",
    },
    down: {
      icon: TrendingDown,
      className: "text-red-600 dark:text-red-400",
      label: "Trending down",
    },
    stable: {
      icon: Minus,
      className: "text-muted-foreground",
      label: "Stable",
    },
  };

  const { icon: Icon, className, label } = config[trend];

  return (
    <div className={cn("flex items-center", className)} title={label}>
      <Icon className="w-3 h-3" />
    </div>
  );
}

/**
 * Success rate bar component
 */
function SuccessRateBar({ rate }: { rate: number }) {
  const percentage = Math.round(rate * 100);
  const successWidth = percentage;
  const failureWidth = 100 - percentage;

  return (
    <div className="flex items-center gap-2 w-full">
      <div className="flex-1 h-2 bg-muted/30 rounded-full overflow-hidden flex">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${successWidth}%` }}
          transition={springs.snappy}
          className="h-full bg-green-500/60"
        />
        {failureWidth > 0 && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${failureWidth}%` }}
            transition={{ ...springs.snappy, delay: 0.1 }}
            className="h-full bg-red-500/40"
          />
        )}
      </div>
      <span className="text-[10px] text-muted-foreground w-10 text-right tabular-nums">
        {percentage}%
      </span>
    </div>
  );
}

export function TemplateMetrics({ limit = 5 }: TemplateMetricsProps) {
  const [templates, setTemplates] = useState<TemplateMetric[]>([]);

  // Load templates from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const data = getTemplateMetrics();
      // Sort by usage count descending and limit
      const sorted = [...data]
        .sort((a, b) => b.usageCount - a.usageCount)
        .slice(0, limit);
      setTemplates(sorted);
    }
  }, [limit]);

  // Calculate totals for context
  const totalUsage = templates.reduce((sum, t) => sum + t.usageCount, 0);
  const avgSuccessRate = templates.length > 0
    ? templates.reduce((sum, t) => sum + t.successRate, 0) / templates.length
    : 0;

  return (
    <div className="glass-primary rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-medium text-foreground">
            Template Adoption
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-3 h-3 text-green-500" />
          <span className="text-[10px] text-muted-foreground">
            {Math.round(avgSuccessRate * 100)}% avg success
          </span>
        </div>
      </div>

      {/* Templates List */}
      {templates.length > 0 ? (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {templates.map((template, idx) => (
            <motion.div
              key={template.id}
              variants={staggerItem}
              className={cn(
                "p-2.5 rounded-lg",
                "bg-background/50 border border-border/50"
              )}
            >
              {/* Template Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-[9px] px-1.5 py-0 tabular-nums"
                  >
                    {idx + 1}
                  </Badge>
                  <span className="text-xs font-medium text-foreground">
                    {template.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground tabular-nums">
                    {template.usageCount.toLocaleString()} uses
                  </span>
                  <TrendIndicator trend={template.trend} />
                </div>
              </div>

              {/* Success Rate Bar */}
              <SuccessRateBar rate={template.successRate} />
            </motion.div>
          ))}

          {/* Summary */}
          <motion.div
            variants={staggerItem}
            className="pt-2 border-t border-border/50"
          >
            <div className="flex items-center justify-between text-[10px] text-muted-foreground">
              <span>
                {totalUsage.toLocaleString()} total generations
              </span>
              <span>
                Top {limit} templates shown
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center mb-3">
            <LayoutTemplate className="w-5 h-5 text-muted-foreground" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-1">
            No Template Data
          </h4>
          <p className="text-xs text-muted-foreground">
            Template usage metrics will appear after Template Studio is active.
          </p>
        </div>
      )}
    </div>
  );
}
