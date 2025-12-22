/**
 * WritingEditor Component Tests
 *
 * Tests for the content input editor component.
 */

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WritingEditor } from "@/components/apps/writing/WritingEditor";

describe("WritingEditor", () => {
  const defaultProps = {
    content: "",
    onContentChange: vi.fn(),
    onImprove: vi.fn(),
    onClear: vi.fn(),
    isLoading: false,
    error: null,
  };

  it("renders the header", () => {
    render(<WritingEditor {...defaultProps} />);
    expect(screen.getByText("Your Content")).toBeInTheDocument();
  });

  it("renders textarea with placeholder", () => {
    render(<WritingEditor {...defaultProps} />);
    expect(
      screen.getByPlaceholderText("Paste or write your content here...")
    ).toBeInTheDocument();
  });

  it("displays character count", () => {
    render(<WritingEditor {...defaultProps} content="Hello" />);
    expect(screen.getByText("5 characters")).toBeInTheDocument();
  });

  it("calls onContentChange when typing", () => {
    const handleChange = vi.fn();
    render(<WritingEditor {...defaultProps} onContentChange={handleChange} />);

    const textarea = screen.getByPlaceholderText("Paste or write your content here...");
    fireEvent.change(textarea, { target: { value: "New content" } });

    expect(handleChange).toHaveBeenCalledWith("New content");
  });

  it("disables Improve button when content is empty", () => {
    render(<WritingEditor {...defaultProps} content="" />);
    expect(screen.getByRole("button", { name: /improve content/i })).toBeDisabled();
  });

  it("enables Improve button when content has text", () => {
    render(<WritingEditor {...defaultProps} content="Some content" />);
    expect(screen.getByRole("button", { name: /improve content/i })).toBeEnabled();
  });

  it("calls onImprove when button is clicked", () => {
    const handleImprove = vi.fn();
    render(
      <WritingEditor
        {...defaultProps}
        content="Some content"
        onImprove={handleImprove}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /improve content/i }));
    expect(handleImprove).toHaveBeenCalled();
  });

  it("calls onClear when clear button is clicked", () => {
    const handleClear = vi.fn();
    render(
      <WritingEditor
        {...defaultProps}
        content="Some content"
        onClear={handleClear}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /clear content/i }));
    expect(handleClear).toHaveBeenCalled();
  });

  it("disables clear button when content is empty", () => {
    render(<WritingEditor {...defaultProps} content="" />);
    expect(screen.getByRole("button", { name: /clear content/i })).toBeDisabled();
  });

  it("shows loading state", () => {
    render(<WritingEditor {...defaultProps} isLoading={true} content="text" />);
    expect(screen.getByText("Improving content...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /processing/i })).toBeDisabled();
  });

  it("disables textarea during loading", () => {
    render(<WritingEditor {...defaultProps} isLoading={true} content="text" />);
    const textarea = screen.getByPlaceholderText("Paste or write your content here...");
    expect(textarea).toBeDisabled();
  });

  it("displays error message", () => {
    render(
      <WritingEditor {...defaultProps} error="Something went wrong" />
    );
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <WritingEditor {...defaultProps} className="custom-editor" />
    );
    expect(container.firstChild).toHaveClass("custom-editor");
  });
});
