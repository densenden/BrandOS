"use client";

/**
 * Template Studio App Page
 *
 * AI-powered template generation and management.
 * Features:
 * - Category-based template browsing
 * - Template preview and usage
 * - AI template generation
 * - Copy and download functionality
 */

import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Plus, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TemplateCategories,
  TemplateCard,
  TemplatePreview,
  GenerateTemplateModal,
} from "@/components/apps/templates";
import { useTemplateStudio } from "@/hooks/useTemplateStudio";
import { type Template } from "@/lib/mockTemplates";
import {
  fadeVariants,
  staggerContainer,
  staggerItem,
  transitions,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function TemplateStudioPage() {
  // Template studio state
  const {
    activeCategory,
    setActiveCategory,
    filteredTemplates,
    generateTemplate,
    isGenerating,
    trackUsage,
  } = useTemplateStudio();

  // Modal state
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);

  // Handle preview
  const handlePreview = useCallback((template: Template) => {
    setPreviewTemplate(template);
    setIsPreviewOpen(true);
  }, []);

  // Handle use template
  const handleUse = useCallback(
    async (template: Template) => {
      try {
        await navigator.clipboard.writeText(template.content);
        trackUsage(template.id);
        // Close preview if open
        setIsPreviewOpen(false);
      } catch (error) {
        console.error("Failed to copy template:", error);
      }
    },
    [trackUsage]
  );

  // Handle generate
  const handleGenerate = useCallback(
    async (templateType: string, context: string) => {
      return await generateTemplate({ templateType, context });
    },
    [generateTemplate]
  );

  return (
    <main className="min-h-screen flex flex-col py-8 px-4 md:px-8">
      {/* Header */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="max-w-[1200px] mx-auto w-full mb-6"
      >
        {/* Back button */}
        <Link
          href="/apps"
          className={cn(
            "inline-flex items-center gap-1.5 text-sm text-muted-foreground",
            "hover:text-foreground transition-colors mb-4"
          )}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Apps
        </Link>

        {/* Title row */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "w-12 h-12 rounded-[22.37%]",
                "bg-primary/10 flex items-center justify-center"
              )}
            >
              <Layout className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-2xl font-light">Template Studio</h1>
              <p className="text-sm text-muted-foreground">
                Brand-safe templates for every occasion
              </p>
            </div>
          </div>
        </div>

        {/* Category tabs */}
        <TemplateCategories
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </motion.div>

      {/* Template grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-[1200px] mx-auto w-full flex-1"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onPreview={handlePreview}
              onUse={handleUse}
            />
          ))}
        </div>

        {/* Empty state */}
        {filteredTemplates.length === 0 && (
          <motion.div
            variants={staggerItem}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <Layout className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground mb-4">
              No templates in this category yet.
            </p>
            <Button onClick={() => setIsGenerateOpen(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Generate One
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Floating action button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, ...transitions.smooth }}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-40"
      >
        <Button
          size="lg"
          onClick={() => setIsGenerateOpen(true)}
          className={cn(
            "h-14 px-6 rounded-full shadow-lg",
            "hover:shadow-xl transition-shadow"
          )}
        >
          <Plus className="w-5 h-5 mr-2" />
          Generate New
        </Button>
      </motion.div>

      {/* Preview modal */}
      <TemplatePreview
        template={previewTemplate}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onUse={handleUse}
      />

      {/* Generate modal */}
      <GenerateTemplateModal
        isOpen={isGenerateOpen}
        onClose={() => setIsGenerateOpen(false)}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
        initialCategory={activeCategory}
      />
    </main>
  );
}
