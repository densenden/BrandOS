"use client";

/**
 * Screen 2 - Brand Intelligence
 *
 * File browser listing canonical brand documents:
 * Values.md, Narrative.md, Tone.md, VisualCodes.md, Governance.md
 *
 * Features:
 * - Section header with description
 * - FileCard list with 5 files
 * - 2-column grid on wider screens (1024px+), single column on mobile
 * - Document editor modal with markdown editing
 * - URL query param support for opening specific documents
 */
import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FileCard } from "@/components/intelligence/FileCard";
import { ModalEditor } from "@/components/modal/ModalEditor";
import { DocumentEditor } from "@/components/editor/DocumentEditor";
import { useChangelog } from "@/contexts/ChangelogContext";
import { mockFiles } from "@/lib/mockData";
import type { FileItem, ChangelogEntry } from "@/types";
import { fadeVariants, slideUpVariants, staggerContainer, staggerItem, transitions } from "@/lib/motion";

/**
 * Map URL slugs to document IDs
 */
const slugToIdMap: Record<string, string> = {
  "tone": "tone",
  "visual-codes": "visual-codes",
  "values": "values",
  "narrative": "narrative",
  "governance": "governance",
};

/**
 * Inner component that uses useSearchParams
 */
function IntelligenceContent() {
  const hasFiles = mockFiles.length > 0;
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const { addEntry } = useChangelog();

  /**
   * Handle URL query param to open specific document
   */
  useEffect(() => {
    const openParam = searchParams.get("open");
    if (openParam && slugToIdMap[openParam]) {
      const documentId = slugToIdMap[openParam];
      const file = mockFiles.find((f) => f.id === documentId);
      if (file) {
        setSelectedFile(file);
        setIsModalOpen(true);
        // Clear the query param after opening
        router.replace("/intelligence", { scroll: false });
      }
    }
  }, [searchParams, router]);

  /**
   * Open file modal
   */
  const openFileModal = useCallback((file: FileItem) => {
    setSelectedFile(file);
    setIsModalOpen(true);
  }, []);

  /**
   * Close modal
   */
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    // Delay clearing selected file to allow exit animation
    setTimeout(() => {
      setSelectedFile(null);
    }, 300);
  }, []);

  /**
   * Handle successful save
   */
  const handleSaveSuccess = useCallback((entry: ChangelogEntry) => {
    addEntry(entry);
    closeModal();
  }, [addEntry, closeModal]);

  return (
    <main className="min-h-screen flex flex-col items-center py-8 px-4 md:px-8">
      {/* Header */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="text-center mb-8 max-w-lg"
      >
        <h1 className="text-2xl font-light mb-3">Brand Intelligence</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The single source of truth. Edit here to affect everything downstream.
        </p>
      </motion.div>

      {/* File List */}
      {hasFiles ? (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[800px] grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {mockFiles.map((file) => (
            <motion.div key={file.id} variants={staggerItem}>
              <FileCard
                id={file.id}
                icon={file.icon}
                filename={file.filename}
                description={file.description}
                version={file.version}
                lastUpdated={file.lastUpdated}
                onClick={() => openFileModal(file)}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        /* Empty State */
        <motion.div
          variants={slideUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...transitions.smooth, delay: 0.2 }}
          className="glass-primary rounded-xl p-8 text-center max-w-md"
        >
          <p className="text-sm text-muted-foreground mb-2">
            No brand documents yet
          </p>
          <p className="text-xs text-muted-foreground/70">
            Create your first brand intelligence document to get started.
          </p>
        </motion.div>
      )}

      {/* File Editor Modal */}
      <ModalEditor
        isOpen={isModalOpen}
        onClose={closeModal}
        closeOnBackdropClick={false}
        closeOnEscape={false}
      >
        {selectedFile && (
          <DocumentEditor
            file={selectedFile}
            onClose={closeModal}
            onSaveSuccess={handleSaveSuccess}
          />
        )}
      </ModalEditor>
    </main>
  );
}

/**
 * Page wrapper with Suspense boundary for useSearchParams
 */
export default function IntelligencePage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <IntelligenceContent />
    </Suspense>
  );
}
