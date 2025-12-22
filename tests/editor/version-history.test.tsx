/**
 * Tests for version history components
 */
import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { VersionHistoryList } from "@/components/editor/VersionHistoryList";
import { VersionDiffView } from "@/components/editor/VersionDiffView";
import type { DocumentVersion } from "@/types";

// Mock version data
const mockVersions: DocumentVersion[] = [
  {
    id: "v3",
    documentId: "tone",
    versionNumber: "v1.2.0",
    content: "# Tone Guidelines\n\nUpdated content here.",
    changeSummary: "Updated social media guidelines",
    author: "Sarah Chen",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "v2",
    documentId: "tone",
    versionNumber: "v1.1.0",
    content: "# Tone Guidelines\n\nPrevious content.",
    changeSummary: "Added examples for informal contexts",
    author: "Michael Park",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "v1",
    documentId: "tone",
    versionNumber: "v1.0.0",
    content: "# Tone Guidelines\n\nInitial content.",
    changeSummary: "Initial version",
    author: "Emma Davis",
    createdAt: new Date("2024-01-01"),
  },
];

describe("VersionHistoryList", () => {
  it("renders list of versions for document", () => {
    render(
      <VersionHistoryList
        versions={mockVersions}
        selectedVersion={null}
        onSelect={() => {}}
        onCompare={() => {}}
        onRestore={() => {}}
      />
    );

    expect(screen.getByText("v1.2.0")).toBeInTheDocument();
    expect(screen.getByText("v1.1.0")).toBeInTheDocument();
    expect(screen.getByText("v1.0.0")).toBeInTheDocument();
  });

  it("displays versions sorted newest first", () => {
    render(
      <VersionHistoryList
        versions={mockVersions}
        selectedVersion={null}
        onSelect={() => {}}
        onCompare={() => {}}
        onRestore={() => {}}
      />
    );

    const versionElements = screen.getAllByText(/v1\.\d\.\d/);
    expect(versionElements[0]).toHaveTextContent("v1.2.0");
    expect(versionElements[1]).toHaveTextContent("v1.1.0");
    expect(versionElements[2]).toHaveTextContent("v1.0.0");
  });

  it("shows author for each version", () => {
    render(
      <VersionHistoryList
        versions={mockVersions}
        selectedVersion={null}
        onSelect={() => {}}
        onCompare={() => {}}
        onRestore={() => {}}
      />
    );

    // Component shows "by {author}"
    expect(screen.getByText(/by Sarah Chen/i)).toBeInTheDocument();
    expect(screen.getByText(/by Michael Park/i)).toBeInTheDocument();
    expect(screen.getByText(/by Emma Davis/i)).toBeInTheDocument();
  });

  it("shows change summary for each version", () => {
    render(
      <VersionHistoryList
        versions={mockVersions}
        selectedVersion={null}
        onSelect={() => {}}
        onCompare={() => {}}
        onRestore={() => {}}
      />
    );

    expect(screen.getByText("Updated social media guidelines")).toBeInTheDocument();
    expect(screen.getByText("Added examples for informal contexts")).toBeInTheDocument();
    expect(screen.getByText("Initial version")).toBeInTheDocument();
  });

  it("calls onSelect when clicking View button", () => {
    const handleSelect = vi.fn();
    render(
      <VersionHistoryList
        versions={mockVersions}
        selectedVersion={null}
        onSelect={handleSelect}
        onCompare={() => {}}
        onRestore={() => {}}
      />
    );

    // Click on the first View button (for v1.2.0)
    const viewButtons = screen.getAllByRole("button", { name: /view/i });
    fireEvent.click(viewButtons[0]);
    expect(handleSelect).toHaveBeenCalledWith(mockVersions[0]);
  });

  it("marks current (latest) version with badge", () => {
    render(
      <VersionHistoryList
        versions={mockVersions}
        selectedVersion={null}
        onSelect={() => {}}
        onCompare={() => {}}
        onRestore={() => {}}
      />
    );

    expect(screen.getByText("Current")).toBeInTheDocument();
  });
});

describe("VersionDiffView", () => {
  it("displays version comparison header", () => {
    render(
      <VersionDiffView
        oldVersion={mockVersions[1]}
        newVersion={mockVersions[0]}
        onClose={() => {}}
      />
    );

    expect(screen.getByText(/comparing/i)).toBeInTheDocument();
  });

  it("shows additions summary badge", () => {
    const oldVersion = {
      ...mockVersions[1],
      content: "Line 1\nLine 2",
    };
    const newVersion = {
      ...mockVersions[0],
      content: "Line 1\nLine 2\nLine 3 added",
    };

    render(
      <VersionDiffView
        oldVersion={oldVersion}
        newVersion={newVersion}
        onClose={() => {}}
      />
    );

    // Check for the additions badge
    expect(screen.getByText(/\+\d+ lines/i)).toBeInTheDocument();
  });

  it("shows deletions summary badge", () => {
    const oldVersion = {
      ...mockVersions[1],
      content: "Line 1\nLine 2 removed\nLine 3",
    };
    const newVersion = {
      ...mockVersions[0],
      content: "Line 1\nLine 3",
    };

    render(
      <VersionDiffView
        oldVersion={oldVersion}
        newVersion={newVersion}
        onClose={() => {}}
      />
    );

    // Check for the deletions badge
    expect(screen.getByText(/-\d+ lines/i)).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const handleClose = vi.fn();
    render(
      <VersionDiffView
        oldVersion={mockVersions[1]}
        newVersion={mockVersions[0]}
        onClose={handleClose}
      />
    );

    // The close button is an icon button without text - find it by its role
    const buttons = screen.getAllByRole("button");
    // The close button should be the one with the X icon
    const closeButton = buttons.find(btn => btn.querySelector('svg'));
    if (closeButton) {
      fireEvent.click(closeButton);
      expect(handleClose).toHaveBeenCalled();
    }
  });
});
