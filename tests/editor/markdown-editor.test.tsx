/**
 * Tests for MarkdownEditor component
 */
import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MarkdownEditor } from "@/components/editor/MarkdownEditor";

describe("MarkdownEditor", () => {
  it("renders textarea with provided content", () => {
    const content = "# Hello World\n\nThis is markdown.";
    render(<MarkdownEditor value={content} onChange={() => {}} />);

    const textarea = screen.getByRole("textbox");
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveValue(content);
  });

  it("fires onChange when user types in textarea", () => {
    const handleChange = vi.fn();
    render(<MarkdownEditor value="" onChange={handleChange} />);

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "New content" } });

    expect(handleChange).toHaveBeenCalledWith("New content");
  });

  it("applies monospace font styling to textarea", () => {
    render(<MarkdownEditor value="Test" onChange={() => {}} />);

    const textarea = screen.getByRole("textbox");
    expect(textarea).toHaveClass("font-mono");
  });

  it("has minimum height style applied", () => {
    render(<MarkdownEditor value="Test" onChange={() => {}} />);

    const textarea = screen.getByRole("textbox");
    // The component uses inline style for minHeight
    const style = textarea.getAttribute("style");
    expect(style).toContain("min-height");
    expect(style).toContain("300px");
  });

  it("Tab key inserts spaces at cursor position", () => {
    const handleChange = vi.fn();
    render(<MarkdownEditor value="HelloWorld" onChange={handleChange} />);

    const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;

    // Set cursor position at index 5 (between "Hello" and "World")
    textarea.setSelectionRange(5, 5);

    // Press Tab - the component inserts 2 spaces
    fireEvent.keyDown(textarea, { key: "Tab" });

    // The component inserts 2 spaces at cursor position
    expect(handleChange).toHaveBeenCalledWith("Hello  World");
  });

  it("disables textarea when disabled prop is true", () => {
    render(<MarkdownEditor value="Test" onChange={() => {}} disabled />);

    const textarea = screen.getByRole("textbox");
    expect(textarea).toBeDisabled();
  });

  it("displays line numbers for content", () => {
    const content = "Line 1\nLine 2\nLine 3";
    render(<MarkdownEditor value={content} onChange={() => {}} />);

    // Should have 3 line numbers
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });
});
