"use client";

/**
 * PDF Export App Page
 *
 * Convert Markdown documents to branded PDFs.
 * Features:
 * - Markdown input/paste area
 * - Live preview
 * - Export settings (page size, header/footer)
 * - Download functionality
 */

import React, { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileDown, Download, Eye, EyeOff, Settings2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  fadeVariants,
  staggerContainer,
  staggerItem,
  transitions,
} from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  DEFAULT_EXPORT_SETTINGS,
  type PDFExportSettings,
  type PDFExportStatus,
} from "./lib/types";

/**
 * Simple markdown to HTML conversion for preview
 */
function parseMarkdown(md: string): string {
  return md
    // Headers
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-medium mt-4 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-medium mt-6 mb-3">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-semibold mt-6 mb-4">$1</h1>')
    // Bold and italic
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Code
    .replace(/`([^`]+)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-sm font-mono">$1</code>')
    // Lists
    .replace(/^- (.+)$/gm, '<li class="ml-4">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, '<ul class="list-disc my-2">$&</ul>')
    // Line breaks
    .replace(/\n\n/g, '</p><p class="my-3">')
    .replace(/\n/g, '<br/>');
}

export default function PDFExportPage() {
  const [content, setContent] = useState("");
  const [settings, setSettings] = useState<PDFExportSettings>(DEFAULT_EXPORT_SETTINGS);
  const [status, setStatus] = useState<PDFExportStatus>("idle");
  const [showSettings, setShowSettings] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Memoized HTML preview
  const previewHtml = useMemo(() => {
    if (!content.trim()) return "";
    return parseMarkdown(content);
  }, [content]);

  const handleExport = useCallback(async () => {
    if (!content.trim()) return;

    setStatus("processing");

    // Brief delay for UX feedback
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Generate HTML document for printing/saving as PDF
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Exported Document - Studio Sen</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

    @page {
      size: ${settings.pageSize};
      margin: 60pt 50pt;
    }

    body {
      font-family: 'Inter', -apple-system, sans-serif;
      font-size: 11pt;
      line-height: 1.6;
      color: #1a1a1a;
      max-width: 100%;
    }

    ${settings.includeHeader ? `
    header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      padding: 20pt 0;
      border-bottom: 1px solid #e5e5e5;
      font-size: 9pt;
      color: #6B3E52;
      font-weight: 500;
    }
    ` : ''}

    ${settings.includeFooter ? `
    footer {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 20pt 0;
      border-top: 1px solid #e5e5e5;
      font-size: 9pt;
      color: #666;
      text-align: center;
    }
    ` : ''}

    h1 { font-size: 24pt; font-weight: 600; margin: 24pt 0 12pt; color: #6B3E52; }
    h2 { font-size: 18pt; font-weight: 600; margin: 20pt 0 10pt; }
    h3 { font-size: 14pt; font-weight: 500; margin: 16pt 0 8pt; }
    p { margin: 8pt 0; }
    ul, ol { margin: 8pt 0; padding-left: 20pt; }
    li { margin: 4pt 0; }
    code { font-family: 'Fira Code', monospace; background: #f5f5f5; padding: 2pt 4pt; border-radius: 3pt; font-size: 10pt; }
    strong { font-weight: 600; }
    em { font-style: italic; }
  </style>
</head>
<body>
  ${settings.includeHeader ? `<header>${settings.headerText}</header>` : ''}
  <main style="padding-top: ${settings.includeHeader ? '40pt' : '0'}; padding-bottom: ${settings.includeFooter ? '40pt' : '0'};">
    <p>${parseMarkdown(content)}</p>
  </main>
  ${settings.includeFooter ? `<footer>${settings.includePageNumbers ? 'Page 1' : ''}</footer>` : ''}
</body>
</html>`;

    // Open print dialog for PDF saving
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();

      // Give fonts time to load, then print
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }

    setStatus("ready");
    setTimeout(() => setStatus("idle"), 2000);
  }, [content, settings]);

  const handleDownloadMarkdown = useCallback(() => {
    if (!content.trim()) return;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [content]);

  const updateSetting = useCallback(<K extends keyof PDFExportSettings>(
    key: K,
    value: PDFExportSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  return (
    <main className="min-h-screen flex flex-col py-8 px-4 md:px-8">
      {/* Header */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="max-w-[800px] mx-auto w-full mb-6"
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
              <FileDown className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-2xl font-light">PDF Export</h1>
              <p className="text-sm text-muted-foreground">
                Convert Markdown to branded PDFs
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSettings(!showSettings)}
          >
            <Settings2 className="w-4 h-4 mr-1.5" />
            Settings
          </Button>
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-[800px] mx-auto w-full flex-1 flex flex-col gap-4"
      >
        {/* Settings panel */}
        {showSettings && (
          <motion.div
            variants={staggerItem}
            className="glass-secondary rounded-xl p-4"
          >
            <h3 className="text-sm font-medium mb-4">Export Settings</h3>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm">Include Header</span>
                <input
                  type="checkbox"
                  checked={settings.includeHeader}
                  onChange={(e) => updateSetting("includeHeader", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm">Include Footer</span>
                <input
                  type="checkbox"
                  checked={settings.includeFooter}
                  onChange={(e) => updateSetting("includeFooter", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm">Page Numbers</span>
                <input
                  type="checkbox"
                  checked={settings.includePageNumbers}
                  onChange={(e) => updateSetting("includePageNumbers", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm">Page Size</span>
                <select
                  value={settings.pageSize}
                  onChange={(e) => updateSetting("pageSize", e.target.value as "A4" | "Letter")}
                  className="h-8 px-2 rounded-md border bg-background text-sm"
                >
                  <option value="A4">A4</option>
                  <option value="Letter">Letter</option>
                </select>
              </label>
            </div>
          </motion.div>
        )}

        {/* Editor / Preview area */}
        <motion.div variants={staggerItem} className="flex-1 flex flex-col md:flex-row gap-4">
          {/* Markdown input */}
          <div className={cn("flex-1 flex flex-col", showPreview && "md:flex-1")}>
            <label htmlFor="markdown" className="text-sm mb-2">
              Markdown Content
            </label>
            <textarea
              id="markdown"
              placeholder="Paste or type your Markdown content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className={cn(
                "flex-1 min-h-[300px] font-mono text-sm resize-none",
                "w-full rounded-md border border-input bg-background px-3 py-2",
                "placeholder:text-muted-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              )}
            />
          </div>

          {/* Preview panel */}
          <AnimatePresence>
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "100%" }}
                exit={{ opacity: 0, width: 0 }}
                transition={transitions.smooth}
                className="flex-1 flex flex-col overflow-hidden"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Preview</span>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="p-1 hover:bg-muted rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div
                  className={cn(
                    "flex-1 min-h-[300px] overflow-auto",
                    "rounded-md border border-input bg-background p-4",
                    "prose prose-sm dark:prose-invert max-w-none"
                  )}
                  dangerouslySetInnerHTML={{ __html: previewHtml || '<p class="text-muted-foreground">Enter content to see preview</p>' }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Actions */}
        <motion.div
          variants={staggerItem}
          className="flex items-center justify-between gap-4"
        >
          <p className="text-xs text-muted-foreground">
            {content.length > 0
              ? `${content.split("\n").length} lines`
              : "Enter Markdown to export"}
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowPreview(!showPreview)}
              disabled={!content.trim()}
            >
              {showPreview ? (
                <>
                  <EyeOff className="w-4 h-4 mr-1.5" />
                  Hide Preview
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-1.5" />
                  Preview
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleDownloadMarkdown}
              disabled={!content.trim()}
            >
              <Download className="w-4 h-4 mr-1.5" />
              .md
            </Button>
            <Button
              onClick={handleExport}
              disabled={!content.trim() || status === "processing"}
            >
              {status === "processing" ? (
                <>
                  <FileDown className="w-4 h-4 mr-1.5 animate-pulse" />
                  Generating...
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4 mr-1.5" />
                  Export PDF
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
