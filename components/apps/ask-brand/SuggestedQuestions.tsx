"use client";

/**
 * SuggestedQuestions Component
 *
 * Displays a grid of suggested brand questions that users can click
 * to populate the chat input.
 */
import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Default suggested questions for Ask Brand
 */
const SUGGESTED_QUESTIONS = [
  "What is our brand voice?",
  "How should we handle customer complaints?",
  "What are our core brand values?",
  "Can we use humor in our communications?",
  "What is our sustainability message?",
];

interface SuggestedQuestionsProps {
  /** Callback when a question is selected */
  onSelectQuestion: (question: string) => void;
  /** Whether the input is disabled (e.g., during streaming) */
  disabled?: boolean;
  /** Optional additional CSS classes */
  className?: string;
}

/**
 * SuggestedQuestions - Displays clickable question chips
 */
export function SuggestedQuestions({
  onSelectQuestion,
  disabled = false,
  className,
}: SuggestedQuestionsProps) {
  const [isExpanded, setIsExpanded] = React.useState(true);

  return (
    <div className={cn("w-full", className)}>
      {/* Header with collapse toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "flex items-center gap-2 w-full py-2",
          "text-xs text-muted-foreground",
          "hover:text-foreground transition-colors",
          "focus-visible:outline-none focus-visible:text-foreground"
        )}
        aria-expanded={isExpanded}
        aria-controls="suggested-questions-list"
      >
        <MessageCircle className="w-3 h-3" />
        <span>Suggested questions</span>
        {isExpanded ? (
          <ChevronUp className="w-3 h-3 ml-auto" />
        ) : (
          <ChevronDown className="w-3 h-3 ml-auto" />
        )}
      </button>

      {/* Questions grid */}
      {isExpanded && (
        <motion.div
          id="suggested-questions-list"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-2 pt-2"
        >
          {SUGGESTED_QUESTIONS.map((question) => (
            <motion.div key={question} variants={staggerItem}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onSelectQuestion(question)}
                disabled={disabled}
                className={cn(
                  "text-xs h-auto py-1.5 px-3",
                  "bg-background/50 hover:bg-background",
                  "border-border/50 hover:border-primary/30",
                  "text-muted-foreground hover:text-foreground",
                  "transition-all duration-150"
                )}
              >
                {question}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
