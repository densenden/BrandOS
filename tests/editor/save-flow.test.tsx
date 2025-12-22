/**
 * Tests for save flow and version creation
 */
import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ChangeSummaryDialog } from "@/components/editor/ChangeSummaryDialog";
import { UnsavedChangesDialog } from "@/components/editor/UnsavedChangesDialog";

describe("ChangeSummaryDialog", () => {
  it("renders Save Changes title", () => {
    render(
      <ChangeSummaryDialog
        isOpen={true}
        onClose={() => {}}
        onSave={() => {}}
        filename="Tone.md"
      />
    );

    expect(screen.getByText("Save Changes")).toBeInTheDocument();
  });

  it("Save button is disabled until 10+ characters entered", async () => {
    render(
      <ChangeSummaryDialog
        isOpen={true}
        onClose={() => {}}
        onSave={() => {}}
        filename="Tone.md"
      />
    );

    // Find the Save & Update button
    const saveButton = screen.getByRole("button", { name: /save & update/i });
    expect(saveButton).toBeDisabled();

    // Find the textarea by its id
    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "Short" } });
    expect(saveButton).toBeDisabled();

    fireEvent.change(textarea, { target: { value: "This is a longer summary that meets the minimum" } });
    await waitFor(() => {
      expect(saveButton).not.toBeDisabled();
    });
  });

  it("shows character count indicator", () => {
    render(
      <ChangeSummaryDialog
        isOpen={true}
        onClose={() => {}}
        onSave={() => {}}
        filename="Tone.md"
      />
    );

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "12345" } });

    // The component shows "{count}/{min} characters minimum"
    expect(screen.getByText(/5\/10 characters minimum/i)).toBeInTheDocument();
  });

  it("calls onSave with summary when Save & Update is clicked", async () => {
    const handleSave = vi.fn();
    render(
      <ChangeSummaryDialog
        isOpen={true}
        onClose={() => {}}
        onSave={handleSave}
        filename="Tone.md"
      />
    );

    const textarea = screen.getByRole("textbox");
    const summary = "Updated voice guidelines for social media";
    fireEvent.change(textarea, { target: { value: summary } });

    const saveButton = screen.getByRole("button", { name: /save & update/i });
    fireEvent.click(saveButton);

    expect(handleSave).toHaveBeenCalledWith(summary);
  });

  it("calls onClose when Cancel is clicked", () => {
    const handleClose = vi.fn();
    render(
      <ChangeSummaryDialog
        isOpen={true}
        onClose={handleClose}
        onSave={() => {}}
        filename="Tone.md"
      />
    );

    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(handleClose).toHaveBeenCalled();
  });
});

describe("UnsavedChangesDialog", () => {
  it("displays unsaved changes warning message", () => {
    render(
      <UnsavedChangesDialog
        isOpen={true}
        onKeepEditing={() => {}}
        onDiscard={() => {}}
      />
    );

    expect(screen.getByText("Unsaved Changes")).toBeInTheDocument();
    expect(screen.getByText(/you have unsaved changes/i)).toBeInTheDocument();
  });

  it("calls onKeepEditing when Keep Editing is clicked", () => {
    const handleKeepEditing = vi.fn();
    render(
      <UnsavedChangesDialog
        isOpen={true}
        onKeepEditing={handleKeepEditing}
        onDiscard={() => {}}
      />
    );

    const keepButton = screen.getByRole("button", { name: /keep editing/i });
    fireEvent.click(keepButton);

    expect(handleKeepEditing).toHaveBeenCalled();
  });

  it("calls onDiscard when Discard is clicked", () => {
    const handleDiscard = vi.fn();
    render(
      <UnsavedChangesDialog
        isOpen={true}
        onKeepEditing={() => {}}
        onDiscard={handleDiscard}
      />
    );

    const discardButton = screen.getByRole("button", { name: /discard/i });
    fireEvent.click(discardButton);

    expect(handleDiscard).toHaveBeenCalled();
  });
});
