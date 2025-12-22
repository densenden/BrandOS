"use client";

/**
 * AuditTrail Component
 *
 * Expanded changelog with filtering capabilities,
 * version diff links, and CSV export functionality.
 */
import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Filter,
  Download,
  ChevronDown,
  ExternalLink,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, springs } from "@/lib/motion";
import { useChangelog } from "@/contexts/ChangelogContext";
import { mockFiles, formatDate, formatTimestamp } from "@/lib/mockData";
import { mockAuthors, getUniqueAuthors } from "@/lib/mockAnalytics";
import type { ChangelogEntry, AuditFilter } from "@/types";

interface AuditTrailProps {
  /** Maximum number of entries to show initially */
  initialLimit?: number;
  /** Callback when "View Diff" is clicked */
  onViewDiff?: (entry: ChangelogEntry) => void;
}

/**
 * Date range filter options
 */
const dateRangeOptions: { value: AuditFilter["dateRange"]; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "all", label: "All time" },
];

/**
 * Filter entries by date range
 */
function filterByDateRange(
  entries: ChangelogEntry[],
  range: AuditFilter["dateRange"]
): ChangelogEntry[] {
  if (range === "all") return entries;

  const now = new Date();
  const daysMap = { "7d": 7, "30d": 30, "90d": 90 };
  const cutoff = new Date(now.getTime() - daysMap[range] * 24 * 60 * 60 * 1000);

  return entries.filter((entry) => new Date(entry.timestamp) >= cutoff);
}

/**
 * Generate CSV content from entries
 */
function generateCSV(entries: ChangelogEntry[]): string {
  const headers = ["Document", "Change Type", "Summary", "Author", "Timestamp"];
  const rows = entries.map((entry) => [
    entry.documentName,
    entry.changeType,
    `"${entry.summary.replace(/"/g, '""')}"`,
    entry.author,
    new Date(entry.timestamp).toISOString(),
  ]);

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

/**
 * Download CSV file
 */
function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function AuditTrail({
  initialLimit = 10,
  onViewDiff,
}: AuditTrailProps) {
  const { changelog } = useChangelog();
  const [showFilters, setShowFilters] = useState(false);
  const [filter, setFilter] = useState<AuditFilter>({
    documentId: null,
    author: null,
    dateRange: "all",
  });
  const [displayLimit, setDisplayLimit] = useState(initialLimit);

  // Get unique authors from changelog
  const authors = useMemo(() => getUniqueAuthors(changelog), [changelog]);

  // Get document options
  const documents = useMemo(
    () => mockFiles.map((f) => ({ id: f.id, name: f.filename })),
    []
  );

  // Apply filters
  const filteredEntries = useMemo(() => {
    let entries = [...changelog];

    // Filter by document
    if (filter.documentId) {
      const doc = documents.find((d) => d.id === filter.documentId);
      if (doc) {
        entries = entries.filter((e) => e.documentName === doc.name);
      }
    }

    // Filter by author
    if (filter.author) {
      entries = entries.filter((e) => e.author === filter.author);
    }

    // Filter by date range
    entries = filterByDateRange(entries, filter.dateRange);

    return entries;
  }, [changelog, filter, documents]);

  // Get displayed entries
  const displayedEntries = filteredEntries.slice(0, displayLimit);
  const hasMore = filteredEntries.length > displayLimit;

  // Active filter count
  const activeFilterCount =
    (filter.documentId ? 1 : 0) +
    (filter.author ? 1 : 0) +
    (filter.dateRange !== "all" ? 1 : 0);

  /**
   * Clear all filters
   */
  const clearFilters = useCallback(() => {
    setFilter({ documentId: null, author: null, dateRange: "all" });
  }, []);

  /**
   * Export filtered entries to CSV
   */
  const handleExport = useCallback(() => {
    const csv = generateCSV(filteredEntries);
    const date = new Date().toISOString().split("T")[0];
    downloadCSV(csv, `brandos-audit-log-${date}.csv`);
  }, [filteredEntries]);

  /**
   * Load more entries
   */
  const loadMore = useCallback(() => {
    setDisplayLimit((prev) => prev + 10);
  }, []);

  return (
    <div className="glass-primary rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-medium text-foreground">
            What We Changed and Why
          </h3>
          <Badge variant="outline" className="text-[9px] px-1.5 py-0">
            {filteredEntries.length}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "text-xs h-7",
              activeFilterCount > 0 && "border-primary/50"
            )}
          >
            <Filter className="w-3 h-3 mr-1.5" />
            Filter
            {activeFilterCount > 0 && (
              <Badge variant="default" className="ml-1.5 text-[9px] px-1 py-0 h-4">
                {activeFilterCount}
              </Badge>
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="text-xs h-7"
          >
            <Download className="w-3 h-3 mr-1.5" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={springs.snappy}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-border/50 mb-4">
              {/* Document Filter */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">Document:</span>
                <select
                  value={filter.documentId || ""}
                  onChange={(e) =>
                    setFilter((f) => ({
                      ...f,
                      documentId: e.target.value || null,
                    }))
                  }
                  className="text-xs h-7 px-2 rounded-md border border-input bg-background text-foreground"
                >
                  <option value="">All</option>
                  {documents.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Author Filter */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">Author:</span>
                <select
                  value={filter.author || ""}
                  onChange={(e) =>
                    setFilter((f) => ({ ...f, author: e.target.value || null }))
                  }
                  className="text-xs h-7 px-2 rounded-md border border-input bg-background text-foreground"
                >
                  <option value="">All</option>
                  {authors.map((author) => (
                    <option key={author} value={author}>
                      {author}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Range Filter */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">Period:</span>
                <select
                  value={filter.dateRange}
                  onChange={(e) =>
                    setFilter((f) => ({
                      ...f,
                      dateRange: e.target.value as AuditFilter["dateRange"],
                    }))
                  }
                  className="text-xs h-7 px-2 rounded-md border border-input bg-background text-foreground"
                >
                  {dateRangeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              {activeFilterCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-[10px] h-6 px-2 text-muted-foreground"
                >
                  <X className="w-3 h-3 mr-1" />
                  Clear
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Entries List */}
      {filteredEntries.length > 0 ? (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {displayedEntries.map((entry) => (
            <motion.div
              key={entry.id}
              variants={staggerItem}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg",
                "bg-background/50 border border-border/50"
              )}
            >
              {/* Change type indicator */}
              <div
                className={cn(
                  "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                  entry.changeType === "created" && "bg-green-500",
                  entry.changeType === "updated" && "bg-blue-500",
                  entry.changeType === "deleted" && "bg-red-500"
                )}
              />

              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-medium text-foreground">
                    {entry.documentName}
                  </span>
                  <Badge variant="outline" className="text-[9px] px-1 py-0">
                    {entry.changeType}
                  </Badge>
                </div>

                {/* Summary */}
                <p className="text-xs text-muted-foreground mb-1">
                  {entry.summary}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground/70">
                    <span>{entry.author}</span>
                    <span>-</span>
                    <span>{formatTimestamp(entry.timestamp)}</span>
                  </div>

                  {onViewDiff && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewDiff(entry)}
                      className="text-[10px] h-5 px-1.5 text-primary hover:text-primary/80"
                    >
                      View Diff
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Load More */}
          {hasMore && (
            <motion.div variants={staggerItem} className="text-center pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={loadMore}
                className="text-xs"
              >
                <ChevronDown className="w-3 h-3 mr-1.5" />
                Load more ({filteredEntries.length - displayLimit} remaining)
              </Button>
            </motion.div>
          )}
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center mb-3">
            <FileText className="w-5 h-5 text-muted-foreground" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-1">
            No Entries Found
          </h4>
          <p className="text-xs text-muted-foreground">
            {activeFilterCount > 0
              ? "Try adjusting your filters to see more results."
              : "No changelog entries available yet."}
          </p>
        </div>
      )}
    </div>
  );
}
