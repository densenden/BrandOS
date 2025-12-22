"use client";

/**
 * TemplatePreview Component
 *
 * Full-screen modal showing template content.
 * Features:
 * - Markdown preview
 * - Copy to clipboard
 * - Download as .md file
 * - Close button
 */

import React, { useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Download, Check, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { type Template, categoryLabels } from "@/lib/mockTemplates";
import { scaleVariants, springs } from "@/lib/motion";

interface TemplatePreviewProps {
  /** Template to preview */
  template: Template | null;
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** Callback when template is used */
  onUse?: (template: Template) => void;
}

export function TemplatePreview({ template, isOpen, onClose, onUse }: TemplatePreviewProps) {
  const [copied, setCopied] = React.useState(false);

  // Copy to clipboard
  const handleCopy = useCallback(async () => {
    if (!template) return;

    try {
      await navigator.clipboard.writeText(template.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  }, [template]);

  // Download as markdown file
  const handleDownload = useCallback(() => {
    if (!template) return;

    const blob = new Blob([template.content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${template.name.toLowerCase().replace(/\s+/g, "-")}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [template]);

  // Handle use template
  const handleUse = useCallback(() => {
    if (!template || !onUse) return;
    onUse(template);
    handleCopy();
  }, [template, onUse, handleCopy]);

  // Simple markdown-to-JSX renderer
  const renderMarkdown = useCallback((content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeContent: string[] = [];
    let inTable = false;
    let tableRows: string[][] = [];

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre
              key={`code-${index}`}
              className="bg-secondary/20 rounded-lg p-4 text-xs overflow-x-auto my-3 font-mono"
            >
              {codeContent.join("\n")}
            </pre>
          );
          codeContent = [];
        }
        inCodeBlock = !inCodeBlock;
        return;
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return;
      }

      // Tables
      if (line.includes("|") && !line.startsWith("|--")) {
        const cells = line
          .split("|")
          .filter((c) => c.trim())
          .map((c) => c.trim());
        if (cells.length > 0) {
          tableRows.push(cells);
        }
        return;
      }

      if (line.startsWith("|--") || line.startsWith("|-")) {
        inTable = true;
        return;
      }

      // Render accumulated table
      if (tableRows.length > 0 && (!line.includes("|") || line.trim() === "")) {
        elements.push(
          <div key={`table-${index}`} className="overflow-x-auto my-3">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  {tableRows[0]?.map((cell, i) => (
                    <th key={i} className="px-3 py-2 text-left font-medium">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.slice(1).map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-border/50">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-3 py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        inTable = false;
      }

      // Headers
      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={index} className="text-xl font-semibold mt-6 mb-3 first:mt-0">
            {line.slice(2)}
          </h1>
        );
        return;
      }
      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={index} className="text-lg font-medium mt-5 mb-2">
            {line.slice(3)}
          </h2>
        );
        return;
      }
      if (line.startsWith("### ")) {
        elements.push(
          <h3 key={index} className="text-base font-medium mt-4 mb-2">
            {line.slice(4)}
          </h3>
        );
        return;
      }

      // Horizontal rule
      if (line === "---") {
        elements.push(<hr key={index} className="my-4 border-border/50" />);
        return;
      }

      // Lists
      if (line.startsWith("- ") || line.startsWith("* ")) {
        const content = line.slice(2);
        // Handle bold in list items
        const formattedContent = content.replace(
          /\*\*(.+?)\*\*/g,
          '<strong class="font-medium">$1</strong>'
        );
        elements.push(
          <li
            key={index}
            className="ml-4 my-1 text-sm list-disc"
            dangerouslySetInnerHTML={{ __html: formattedContent }}
          />
        );
        return;
      }

      // Numbered lists
      const numberedMatch = line.match(/^(\d+)\.\s(.+)/);
      if (numberedMatch) {
        const content = numberedMatch[2];
        const formattedContent = content.replace(
          /\*\*(.+?)\*\*/g,
          '<strong class="font-medium">$1</strong>'
        );
        elements.push(
          <li
            key={index}
            className="ml-4 my-1 text-sm list-decimal"
            dangerouslySetInnerHTML={{ __html: formattedContent }}
          />
        );
        return;
      }

      // Blockquotes
      if (line.startsWith("> ")) {
        elements.push(
          <blockquote
            key={index}
            className="border-l-2 border-primary/50 pl-4 my-2 text-sm italic text-muted-foreground"
          >
            {line.slice(2)}
          </blockquote>
        );
        return;
      }

      // Regular paragraphs
      if (line.trim()) {
        const formattedContent = line
          .replace(/\*\*(.+?)\*\*/g, '<strong class="font-medium">$1</strong>')
          .replace(/\[(.+?)\]/g, '<span class="text-primary">[$1]</span>');
        elements.push(
          <p
            key={index}
            className="my-2 text-sm"
            dangerouslySetInnerHTML={{ __html: formattedContent }}
          />
        );
      }
    });

    // Handle any remaining table
    if (tableRows.length > 0) {
      elements.push(
        <div key="table-final" className="overflow-x-auto my-3">
          <table className="min-w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                {tableRows[0]?.map((cell, i) => (
                  <th key={i} className="px-3 py-2 text-left font-medium">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border/50">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-3 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    return elements;
  }, []);

  return (
    <AnimatePresence>
      {isOpen && template && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            variants={scaleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={springs.smooth}
            className={cn(
              "fixed inset-4 md:inset-8 lg:inset-12 z-50",
              "glass-light rounded-2xl overflow-hidden",
              "flex flex-col"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div>
                  <h2 className="text-lg font-medium">{template.name}</h2>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="outline" className="text-[10px]">
                      {categoryLabels[template.category]}
                    </Badge>
                    <Badge variant="secondary" className="text-[10px]">
                      <TrendingUp className="w-2.5 h-2.5 mr-1" />
                      {template.usageCount} uses
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  className="hidden sm:flex"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1 text-green-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
                {onUse && (
                  <Button variant="default" size="sm" onClick={handleUse}>
                    Use Template
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={onClose}
                  className="ml-2"
                >
                  <X className="w-4 h-4" />
                  <span className="sr-only">Close</span>
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto">{renderMarkdown(template.content)}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
