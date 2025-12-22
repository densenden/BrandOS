/**
 * Tests for DocumentEditor component
 */
import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DocumentEditor } from "@/components/editor/DocumentEditor";
import { ChangelogProvider } from "@/contexts/ChangelogContext";
import type { FileItem } from "@/types";

// Mock file for testing
const mockFile: FileItem = {
  id: "tone",
  icon: "MessageSquare",
  filename: "Tone.md",
  description: "Voice and tone guidelines",
  version: "v3.1.0",
  lastUpdated: new Date("2024-01-15"),
};

// Wrapper with providers
const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <ChangelogProvider>
      {ui}
    </ChangelogProvider>
  );
};

describe("DocumentEditor", () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("renders three tabs: Edit, Preview, History", () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    expect(screen.getByRole("button", { name: /edit/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /preview/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /history/i })).toBeInTheDocument();
  });

  it("shows Edit tab content by default", () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    // Edit tab should be active (has secondary variant)
    const editButton = screen.getByRole("button", { name: /edit/i });
    expect(editButton).toHaveClass("bg-secondary");
  });

  it("clicking Preview tab shows MarkdownPreview", async () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    const previewTab = screen.getByRole("button", { name: /preview/i });
    fireEvent.click(previewTab);

    await waitFor(() => {
      expect(previewTab).toHaveClass("bg-secondary");
    });
  });

  it("clicking History tab shows version history", async () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    const historyTab = screen.getByRole("button", { name: /history/i });
    fireEvent.click(historyTab);

    await waitFor(() => {
      expect(historyTab).toHaveClass("bg-secondary");
    });
  });

  it("Save Changes button is disabled when content is unchanged", () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    const saveButton = screen.getByRole("button", { name: /save changes/i });
    expect(saveButton).toBeDisabled();
  });

  it("Save Changes button is enabled when content is modified", async () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    // Find the first textarea (there may be multiple for responsive layout)
    const textareas = screen.getAllByRole("textbox");
    fireEvent.change(textareas[0], { target: { value: "Modified content" } });

    await waitFor(() => {
      const saveButton = screen.getByRole("button", { name: /save changes/i });
      expect(saveButton).not.toBeDisabled();
    });
  });

  it("displays document filename in header", () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    expect(screen.getByText("Tone.md")).toBeInTheDocument();
  });

  it("displays current version badge", () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    // The version comes from mockFiles not the passed file prop
    // Document editor fetches the current file from mockFiles
    expect(screen.getByText("v3.1.0")).toBeInTheDocument();
  });

  it("shows Unsaved badge when content is modified", async () => {
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={() => {}} />
    );

    // Find the first textarea
    const textareas = screen.getAllByRole("textbox");
    fireEvent.change(textareas[0], { target: { value: "Modified content" } });

    await waitFor(() => {
      expect(screen.getByText("Unsaved")).toBeInTheDocument();
    });
  });

  it("calls onClose when Cancel is clicked with no changes", () => {
    const handleClose = vi.fn();
    renderWithProviders(
      <DocumentEditor file={mockFile} onClose={handleClose} />
    );

    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(handleClose).toHaveBeenCalled();
  });
});
