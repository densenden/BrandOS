/**
 * WritingOutput Component Tests
 *
 * Tests for the improved content display component.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { WritingOutput } from "@/components/apps/writing/WritingOutput";

// Mock clipboard API
const mockClipboard = {
  writeText: vi.fn(),
};

Object.assign(navigator, {
  clipboard: mockClipboard,
});

describe("WritingOutput", () => {
  const defaultProps = {
    originalContent: "Original text",
    improvedContent: "",
    onApplyChanges: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockClipboard.writeText.mockResolvedValue(undefined);
  });

  it("shows empty state when no improved content", () => {
    render(<WritingOutput {...defaultProps} />);
    expect(
      screen.getByText("Improved content will appear here")
    ).toBeInTheDocument();
  });

  it("displays improved content", () => {
    render(
      <WritingOutput
        {...defaultProps}
        improvedContent="This is the improved text"
      />
    );
    expect(screen.getByText("This is the improved text")).toBeInTheDocument();
  });

  it("renders the header", () => {
    render(
      <WritingOutput {...defaultProps} improvedContent="Improved text" />
    );
    expect(screen.getByText("Improved Content")).toBeInTheDocument();
  });

  it("copies content to clipboard when copy button is clicked", async () => {
    render(
      <WritingOutput
        {...defaultProps}
        improvedContent="Content to copy"
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /copy to clipboard/i }));

    await waitFor(() => {
      expect(mockClipboard.writeText).toHaveBeenCalledWith("Content to copy");
    });
  });

  it("shows 'Copied!' feedback after copying", async () => {
    render(
      <WritingOutput
        {...defaultProps}
        improvedContent="Content to copy"
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /copy to clipboard/i }));

    await waitFor(() => {
      expect(screen.getByText("Copied!")).toBeInTheDocument();
    });
  });

  it("calls onApplyChanges when Apply button is clicked", () => {
    const handleApply = vi.fn();
    render(
      <WritingOutput
        {...defaultProps}
        improvedContent="Improved text"
        onApplyChanges={handleApply}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /apply changes/i }));
    expect(handleApply).toHaveBeenCalled();
  });

  it("has diff toggle button", () => {
    render(
      <WritingOutput {...defaultProps} improvedContent="Improved text" />
    );
    expect(screen.getByRole("button", { name: /show diff/i })).toBeInTheDocument();
  });

  it("toggles diff view", () => {
    render(
      <WritingOutput
        {...defaultProps}
        originalContent="Original content"
        improvedContent="Improved content"
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /show diff/i }));
    expect(screen.getByText("Original")).toBeInTheDocument();
    expect(screen.getByText("Improved")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /hide diff/i }));
    expect(screen.queryByText("Original")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <WritingOutput
        {...defaultProps}
        improvedContent="Text"
        className="custom-output"
      />
    );
    expect(container.firstChild).toHaveClass("custom-output");
  });
});
