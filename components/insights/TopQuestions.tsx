"use client";

/**
 * TopQuestions Component
 *
 * Displays the most frequently asked questions from Ask Brand
 * with category badges and quality indicators.
 */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HelpCircle, ThumbsUp, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { getQuestionMetrics, seedQuestionMetrics } from "@/lib/mockAnalytics";
import type { QuestionMetric, QuestionCategory } from "@/types";

interface TopQuestionsProps {
  /** Maximum number of questions to display */
  limit?: number;
}

/**
 * Category styling and labels
 */
const categoryConfig: Record<
  QuestionCategory,
  { label: string; className: string }
> = {
  tone: {
    label: "Tone",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  visual: {
    label: "Visual",
    className: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  },
  governance: {
    label: "Governance",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  general: {
    label: "General",
    className: "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20",
  },
};

/**
 * Quality indicator component
 */
function QualityIndicator({ score }: { score: number }) {
  const percentage = Math.round(score * 100);
  const isGood = percentage >= 85;
  const isOkay = percentage >= 70 && percentage < 85;

  return (
    <div
      className={cn(
        "flex items-center gap-1 text-[10px]",
        isGood && "text-green-600 dark:text-green-400",
        isOkay && "text-yellow-600 dark:text-yellow-400",
        !isGood && !isOkay && "text-red-600 dark:text-red-400"
      )}
      title={`${percentage}% response quality`}
    >
      <ThumbsUp className="w-3 h-3" />
      <span>{percentage}%</span>
    </div>
  );
}

export function TopQuestions({ limit = 10 }: TopQuestionsProps) {
  const [questions, setQuestions] = useState<QuestionMetric[]>([]);

  // Load questions from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const data = getQuestionMetrics();
      // Sort by ask count descending and limit
      const sorted = [...data].sort((a, b) => b.askCount - a.askCount).slice(0, limit);
      setQuestions(sorted);
    }
  }, [limit]);

  // Calculate total asks for context
  const totalAsks = questions.reduce((sum, q) => sum + q.askCount, 0);

  return (
    <div className="glass-primary rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-medium text-foreground">
            Top Questions in Ask Brand
          </h3>
        </div>
        <Badge variant="outline" className="text-[9px] px-1.5 py-0">
          {totalAsks} total
        </Badge>
      </div>

      {/* Questions List */}
      {questions.length > 0 ? (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          {questions.map((question, idx) => {
            const category = categoryConfig[question.category];
            return (
              <motion.div
                key={question.id}
                variants={staggerItem}
                className={cn(
                  "flex items-start gap-3 p-2.5 rounded-lg",
                  "bg-background/50 border border-border/50",
                  "hover:bg-background/80 transition-colors cursor-default"
                )}
              >
                {/* Rank Badge */}
                <Badge
                  variant="outline"
                  className="text-[9px] px-1.5 py-0 flex-shrink-0 tabular-nums"
                >
                  {idx + 1}
                </Badge>

                {/* Question Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground mb-1.5 leading-relaxed">
                    {question.text}
                  </p>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Category Badge */}
                    <Badge
                      variant="outline"
                      className={cn("text-[9px] px-1.5 py-0", category.className)}
                    >
                      {category.label}
                    </Badge>

                    {/* Ask Count */}
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <TrendingUp className="w-3 h-3" />
                      <span>{question.askCount} asks</span>
                    </div>

                    {/* Quality Indicator */}
                    <QualityIndicator score={question.qualityScore} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center mb-3">
            <HelpCircle className="w-5 h-5 text-muted-foreground" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-1">
            No Questions Yet
          </h4>
          <p className="text-xs text-muted-foreground">
            Questions from Ask Brand will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
