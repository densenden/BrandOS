"use client";

/**
 * GenerateTemplateModal Component
 *
 * Modal for AI-powered template generation.
 * Features:
 * - Template type selector
 * - Context/description textarea
 * - Generate button with loading state
 * - Preview generated content
 * - Save to library option
 */

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Save, RotateCcw, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { scaleVariants, springs } from "@/lib/motion";
import { type TemplateCategory, categoryLabels } from "@/lib/mockTemplates";

interface GenerateTemplateModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** Callback to generate template */
  onGenerate: (templateType: string, context: string) => Promise<string>;
  /** Whether generation is in progress */
  isGenerating: boolean;
  /** Initial category to use */
  initialCategory?: TemplateCategory;
}

const templateTypes = [
  { value: "email-welcome", label: "Welcome Email" },
  { value: "email-newsletter", label: "Newsletter" },
  { value: "email-outreach", label: "Cold Outreach" },
  { value: "email-followup", label: "Follow-up" },
  { value: "social-announcement", label: "Social Announcement" },
  { value: "social-engagement", label: "Social Engagement Post" },
  { value: "social-story", label: "Story/Reel Caption" },
  { value: "presentation-intro", label: "Presentation Intro Slide" },
  { value: "presentation-summary", label: "Executive Summary Slide" },
  { value: "document-brief", label: "Project Brief" },
  { value: "document-proposal", label: "Proposal Section" },
  { value: "document-report", label: "Report Summary" },
];

export function GenerateTemplateModal({
  isOpen,
  onClose,
  onGenerate,
  isGenerating,
  initialCategory = "email",
}: GenerateTemplateModalProps) {
  const [templateType, setTemplateType] = useState(
    initialCategory === "email"
      ? "email-welcome"
      : initialCategory === "social"
        ? "social-announcement"
        : initialCategory === "presentation"
          ? "presentation-intro"
          : "document-brief"
  );
  const [context, setContext] = useState("");
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Reset state when modal closes
  const handleClose = useCallback(() => {
    setGeneratedContent(null);
    setError(null);
    setContext("");
    setCopied(false);
    onClose();
  }, [onClose]);

  // Generate template
  const handleGenerate = useCallback(async () => {
    if (!context.trim()) {
      setError("Please provide a description or context for the template");
      return;
    }

    setError(null);
    try {
      const result = await onGenerate(templateType, context);
      setGeneratedContent(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate template");
    }
  }, [templateType, context, onGenerate]);

  // Regenerate
  const handleRegenerate = useCallback(() => {
    setGeneratedContent(null);
    handleGenerate();
  }, [handleGenerate]);

  // Copy generated content
  const handleCopy = useCallback(async () => {
    if (!generatedContent) return;

    try {
      await navigator.clipboard.writeText(generatedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }, [generatedContent]);

  // Simple markdown preview
  const renderPreview = useCallback((content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("# ")) {
        return (
          <h1 key={i} className="text-lg font-semibold mt-4 mb-2 first:mt-0">
            {line.slice(2)}
          </h1>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h2 key={i} className="text-base font-medium mt-3 mb-1">
            {line.slice(3)}
          </h2>
        );
      }
      if (line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <li key={i} className="ml-4 text-sm list-disc">
            {line.slice(2)}
          </li>
        );
      }
      if (line.trim()) {
        return (
          <p key={i} className="text-sm my-1">
            {line}
          </p>
        );
      }
      return <div key={i} className="h-2" />;
    });
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            variants={scaleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={springs.smooth}
            className={cn(
              "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50",
              "w-full max-w-2xl max-h-[90vh]",
              "glass-light rounded-2xl overflow-hidden",
              "flex flex-col"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-medium">Generate Template</h2>
              </div>
              <Button variant="ghost" size="icon-sm" onClick={handleClose}>
                <X className="w-4 h-4" />
                <span className="sr-only">Close</span>
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {!generatedContent ? (
                // Input form
                <div className="space-y-4">
                  {/* Template type selector */}
                  <div>
                    <label
                      htmlFor="template-type"
                      className="block text-sm font-medium mb-2"
                    >
                      Template Type
                    </label>
                    <select
                      id="template-type"
                      value={templateType}
                      onChange={(e) => setTemplateType(e.target.value)}
                      className={cn(
                        "w-full px-3 py-2 rounded-lg",
                        "bg-background border border-border",
                        "text-sm text-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-ring"
                      )}
                    >
                      {templateTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Context textarea */}
                  <div>
                    <label
                      htmlFor="context"
                      className="block text-sm font-medium mb-2"
                    >
                      Context & Description
                    </label>
                    <textarea
                      id="context"
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder="Describe what you need this template for. Include any specific requirements, target audience, or key messages..."
                      rows={6}
                      className={cn(
                        "w-full px-3 py-2 rounded-lg resize-none",
                        "bg-background border border-border",
                        "text-sm text-foreground placeholder:text-muted-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-ring"
                      )}
                    />
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      The more context you provide, the better the generated template will match your needs.
                    </p>
                  </div>

                  {/* Error message */}
                  {error && (
                    <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <p className="text-sm text-destructive">{error}</p>
                    </div>
                  )}
                </div>
              ) : (
                // Generated content preview
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium">Generated Template</h3>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleRegenerate}
                        disabled={isGenerating}
                      >
                        <RotateCcw className="w-3 h-3 mr-1" />
                        Regenerate
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleCopy}>
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 mr-1 text-green-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 mr-1" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-background border border-border max-h-[50vh] overflow-y-auto">
                    {renderPreview(generatedContent)}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-4 border-t border-border/50">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              {!generatedContent ? (
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !context.trim()}
                >
                  {isGenerating ? (
                    <>
                      <Spinner size="sm" className="mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-1" />
                      Generate
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleClose}>
                  <Save className="w-4 h-4 mr-1" />
                  Done
                </Button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
