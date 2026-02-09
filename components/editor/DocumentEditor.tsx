"use client";

/**
 * DocumentEditor Component
 *
 * Full document editor with three tabs:
 * - Edit: Markdown textarea with side-by-side preview (desktop)
 * - Preview: Full preview (mobile)
 * - History: Version history list
 *
 * Features:
 * - Draft autosave to localStorage every 30 seconds
 * - Restore draft prompt on open
 * - Unsaved changes confirmation
 * - Change summary dialog before save
 */
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigationSource } from "@/hooks/useNavigationSource";
import { MarkdownEditor } from "./MarkdownEditor";
import { MarkdownPreview } from "./MarkdownPreview";
import { VersionHistoryList } from "./VersionHistoryList";
import { VersionDiffView } from "./VersionDiffView";
import { ChangeSummaryDialog } from "./ChangeSummaryDialog";
import { UnsavedChangesDialog } from "./UnsavedChangesDialog";
import { DraftRestoreDialog } from "./DraftRestoreDialog";
import {
  mockDocumentContent,
  mockVersionHistory,
  mockFiles,
  createVersionEntry,
  addVersionToHistory,
  updateFileVersion,
  updateDocumentContent,
  addChangelogEntry,
  generateChangelogId,
  formatTimestamp,
} from "@/lib/mockData";
import { fadeVariants, transitions } from "@/lib/motion";
import type { FileItem, EditorTab, DocumentVersion, ChangelogEntry } from "@/types";

interface DocumentEditorProps {
  /** The file being edited */
  file: FileItem;
  /** Callback when editor should close */
  onClose: () => void;
  /** Callback when save is successful */
  onSaveSuccess?: (entry: ChangelogEntry) => void;
}

const DRAFT_KEY_PREFIX = "brandos-draft-";
const AUTOSAVE_INTERVAL = 30000; // 30 seconds

/**
 * Get the draft key for a document
 */
function getDraftKey(documentId: string): string {
  return `${DRAFT_KEY_PREFIX}${documentId}`;
}

/**
 * DocumentEditor - Main editor component with Edit/Preview/History tabs.
 */
export function DocumentEditor({ file, onClose, onSaveSuccess }: DocumentEditorProps) {
  const router = useRouter();
  const { isFromImpactGraph, getBackUrl, clearSource } = useNavigationSource();

  // Tab state
  const [activeTab, setActiveTab] = useState<EditorTab>("edit");

  // Content state
  const [content, setContent] = useState<string>("");
  const [originalContent, setOriginalContent] = useState<string>("");

  // Version history state
  const [selectedVersion, setSelectedVersion] = useState<DocumentVersion | null>(null);
  const [compareVersion, setCompareVersion] = useState<DocumentVersion | null>(null);
  const [showDiffView, setShowDiffView] = useState(false);

  // Dialog states
  const [showChangeSummary, setShowChangeSummary] = useState(false);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [showDraftRestore, setShowDraftRestore] = useState(false);
  const [draftTimestamp, setDraftTimestamp] = useState<Date | null>(null);

  // Refs
  const autosaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const pendingCloseRef = useRef(false);

  /**
   * Check if content has been modified
   */
  const isDirty = content !== originalContent;

  /**
   * Get current file version
   */
  const currentFile = mockFiles.find((f) => f.id === file.id) || file;

  /**
   * Load initial content and check for drafts
   */
  useEffect(() => {
    const documentContent = mockDocumentContent[file.id] || "";
    setOriginalContent(documentContent);
    setContent(documentContent);

    // Check for existing draft
    if (typeof window !== "undefined") {
      const draftKey = getDraftKey(file.id);
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft) {
        try {
          const draft = JSON.parse(savedDraft);
          if (draft.content !== documentContent) {
            setDraftTimestamp(new Date(draft.savedAt));
            setShowDraftRestore(true);
          } else {
            // Draft matches current content, clear it
            localStorage.removeItem(draftKey);
          }
        } catch {
          localStorage.removeItem(draftKey);
        }
      }
    }
  }, [file.id]);

  /**
   * Autosave draft to localStorage
   */
  const saveDraft = useCallback(() => {
    if (typeof window !== "undefined" && isDirty) {
      const draftKey = getDraftKey(file.id);
      const draft = {
        documentId: file.id,
        content,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(draftKey, JSON.stringify(draft));
    }
  }, [file.id, content, isDirty]);

  /**
   * Set up autosave timer
   */
  useEffect(() => {
    if (isDirty) {
      autosaveTimerRef.current = setInterval(saveDraft, AUTOSAVE_INTERVAL);
    }

    return () => {
      if (autosaveTimerRef.current) {
        clearInterval(autosaveTimerRef.current);
      }
    };
  }, [isDirty, saveDraft]);

  /**
   * Clear draft from localStorage
   */
  const clearDraft = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(getDraftKey(file.id));
    }
  }, [file.id]);

  /**
   * Handle draft restore
   */
  const handleRestoreDraft = useCallback(() => {
    if (typeof window !== "undefined") {
      const draftKey = getDraftKey(file.id);
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft) {
        try {
          const draft = JSON.parse(savedDraft);
          setContent(draft.content);
        } catch {
          // Ignore parse errors
        }
      }
    }
    setShowDraftRestore(false);
  }, [file.id]);

  /**
   * Handle draft discard
   */
  const handleDiscardDraft = useCallback(() => {
    clearDraft();
    setShowDraftRestore(false);
  }, [clearDraft]);

  /**
   * Handle close attempt
   */
  const handleCloseAttempt = useCallback(() => {
    if (isDirty) {
      pendingCloseRef.current = true;
      setShowUnsavedDialog(true);
    } else {
      onClose();
    }
  }, [isDirty, onClose]);

  /**
   * Handle discard changes
   */
  const handleDiscardChanges = useCallback(() => {
    clearDraft();
    setShowUnsavedDialog(false);
    if (pendingCloseRef.current) {
      pendingCloseRef.current = false;
      onClose();
    }
  }, [clearDraft, onClose]);

  /**
   * Handle keep editing
   */
  const handleKeepEditing = useCallback(() => {
    pendingCloseRef.current = false;
    setShowUnsavedDialog(false);
  }, []);

  /**
   * Handle save button click
   */
  const handleSaveClick = useCallback(() => {
    if (isDirty) {
      setShowChangeSummary(true);
    }
  }, [isDirty]);

  /**
   * Handle save with summary
   */
  const handleSaveWithSummary = useCallback(
    (summary: string) => {
      // Create new version
      const newVersion = createVersionEntry(file.id, content, summary, currentFile.version);

      // Update mock data
      addVersionToHistory(file.id, newVersion);
      updateFileVersion(file.id, newVersion.versionNumber);
      updateDocumentContent(file.id, content);

      // Create changelog entry
      const changelogEntry: ChangelogEntry = {
        id: generateChangelogId(),
        documentName: file.filename,
        changeType: "updated",
        summary,
        timestamp: new Date(),
        author: "Current User",
      };
      addChangelogEntry(changelogEntry);

      // Clear draft and update state
      clearDraft();
      setOriginalContent(content);
      setShowChangeSummary(false);

      // Notify parent
      onSaveSuccess?.(changelogEntry);
    },
    [file.id, file.filename, content, currentFile.version, clearDraft, onSaveSuccess]
  );

  /**
   * Handle version select in history
   */
  const handleVersionSelect = useCallback((version: DocumentVersion) => {
    setSelectedVersion(version);
    setShowDiffView(false);
  }, []);

  /**
   * Handle compare versions
   */
  const handleCompareVersions = useCallback((version: DocumentVersion) => {
    setCompareVersion(version);
    setShowDiffView(true);
  }, []);

  /**
   * Handle restore version
   */
  const handleRestoreVersion = useCallback(
    (version: DocumentVersion) => {
      // Create new version with restore summary
      const newVersion = createVersionEntry(
        file.id,
        version.content,
        `Restored from ${version.versionNumber}`,
        currentFile.version
      );

      // Update mock data
      addVersionToHistory(file.id, newVersion);
      updateFileVersion(file.id, newVersion.versionNumber);
      updateDocumentContent(file.id, version.content);

      // Create changelog entry
      const changelogEntry: ChangelogEntry = {
        id: generateChangelogId(),
        documentName: file.filename,
        changeType: "updated",
        summary: `Restored from ${version.versionNumber}`,
        timestamp: new Date(),
        author: "Current User",
      };
      addChangelogEntry(changelogEntry);

      // Update state
      setContent(version.content);
      setOriginalContent(version.content);
      setSelectedVersion(null);
      setActiveTab("edit");

      // Notify parent
      onSaveSuccess?.(changelogEntry);
    },
    [file.id, file.filename, currentFile.version, onSaveSuccess]
  );

  /**
   * Get version history for current document
   */
  const versionHistory = mockVersionHistory[file.id] || [];

  return (
    <div className="flex flex-col h-full">
      {/* Header with tabs */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          {/* Back button when navigated from Impact Graph */}
          {isFromImpactGraph && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                clearSource();
                router.push(getBackUrl(file.filename));
              }}
              className="h-7 text-xs gap-1 -ml-2"
            >
              <ArrowLeft className="w-3 h-3" />
              Back
            </Button>
          )}
          <h2 className="text-lg font-medium text-foreground">{currentFile.filename}</h2>
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 font-mono">
            {currentFile.version}
          </Badge>
          {isDirty && (
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              Unsaved
            </Badge>
          )}
          {/* Source context badge */}
          {isFromImpactGraph && (
            <Badge variant="outline" className="text-[10px] px-1.5 py-0 gap-1">
              <GitBranch className="w-3 h-3" />
              From: Impact Graph
            </Badge>
          )}
        </div>

        {/* Tab buttons */}
        <div className="flex items-center gap-1">
          {(["edit", "preview", "history"] as EditorTab[]).map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveTab(tab)}
              className="text-xs capitalize"
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === "edit" && (
            <motion.div
              key="edit"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={transitions.fast}
              className="h-full flex"
            >
              {/* Desktop: Side by side */}
              <div className="hidden md:flex flex-1 gap-4 p-4">
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground mb-2">Editor</div>
                  <MarkdownEditor value={content} onChange={setContent} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground mb-2">Preview</div>
                  <div className="border border-border/50 rounded-lg bg-background/50">
                    <MarkdownPreview content={content} />
                  </div>
                </div>
              </div>

              {/* Mobile: Editor only */}
              <div className="md:hidden flex-1 p-4">
                <MarkdownEditor value={content} onChange={setContent} />
              </div>
            </motion.div>
          )}

          {activeTab === "preview" && (
            <motion.div
              key="preview"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={transitions.fast}
              className="h-full p-4"
            >
              <div className="border border-border/50 rounded-lg bg-background/50 h-full">
                <MarkdownPreview content={content} className="h-full" />
              </div>
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={transitions.fast}
              className="h-full p-4"
            >
              {showDiffView && compareVersion ? (
                <VersionDiffView
                  oldVersion={compareVersion}
                  newVersion={versionHistory[0]}
                  onClose={() => setShowDiffView(false)}
                />
              ) : (
                <VersionHistoryList
                  versions={versionHistory}
                  selectedVersion={selectedVersion}
                  onSelect={handleVersionSelect}
                  onCompare={handleCompareVersions}
                  onRestore={handleRestoreVersion}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer with actions */}
      <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border/50">
        <Button variant="outline" size="sm" onClick={handleCloseAttempt}>
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={handleSaveClick}
          disabled={!isDirty}
          className={cn(!isDirty && "opacity-50 cursor-not-allowed")}
        >
          Save Changes
        </Button>
      </div>

      {/* Dialogs */}
      <ChangeSummaryDialog
        isOpen={showChangeSummary}
        onClose={() => setShowChangeSummary(false)}
        onSave={handleSaveWithSummary}
        filename={file.filename}
      />

      <UnsavedChangesDialog
        isOpen={showUnsavedDialog}
        onKeepEditing={handleKeepEditing}
        onDiscard={handleDiscardChanges}
      />

      <DraftRestoreDialog
        isOpen={showDraftRestore}
        timestamp={draftTimestamp}
        onRestore={handleRestoreDraft}
        onDiscard={handleDiscardDraft}
      />
    </div>
  );
}
