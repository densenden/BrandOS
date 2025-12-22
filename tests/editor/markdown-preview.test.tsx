/**
 * Tests for MarkdownPreview component
 */
import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MarkdownPreview } from "@/components/editor/MarkdownPreview";

describe("MarkdownPreview", () => {
  it("renders provided markdown content", () => {
    render(<MarkdownPreview content="Hello World" />);
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  it("renders headings with correct hierarchy", () => {
    const content = "# Heading 1\n## Heading 2\n### Heading 3";
    render(<MarkdownPreview content={content} />);

    const h1 = screen.getByRole("heading", { level: 1 });
    const h2 = screen.getByRole("heading", { level: 2 });
    const h3 = screen.getByRole("heading", { level: 3 });

    expect(h1).toHaveTextContent("Heading 1");
    expect(h2).toHaveTextContent("Heading 2");
    expect(h3).toHaveTextContent("Heading 3");
  });

  it("renders bold and italic text with correct styles", () => {
    const content = "**bold text** and *italic text*";
    render(<MarkdownPreview content={content} />);

    const bold = screen.getByText("bold text");
    const italic = screen.getByText("italic text");

    expect(bold.tagName).toBe("STRONG");
    expect(italic.tagName).toBe("EM");
  });

  it("renders code blocks with monospace font", () => {
    const content = "```\nconst x = 1;\n```";
    render(<MarkdownPreview content={content} />);

    const pre = screen.getByText("const x = 1;").closest("pre");
    expect(pre).toHaveClass("font-mono");
  });

  it("renders inline code with styling", () => {
    const content = "Use `code` inline";
    render(<MarkdownPreview content={content} />);

    const code = screen.getByText("code");
    expect(code.tagName).toBe("CODE");
    expect(code).toHaveClass("font-mono");
  });

  it("renders links as clickable anchors", () => {
    const content = "[Studio Sen](https://sen.studio)";
    render(<MarkdownPreview content={content} />);

    const link = screen.getByRole("link", { name: "Studio Sen" });
    expect(link).toHaveAttribute("href", "https://sen.studio");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders unordered lists correctly", () => {
    const content = "- Item 1\n- Item 2\n- Item 3";
    render(<MarkdownPreview content={content} />);

    const list = screen.getByRole("list");
    expect(list.tagName).toBe("UL");

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
  });

  it("renders ordered lists correctly", () => {
    const content = "1. First\n2. Second\n3. Third";
    render(<MarkdownPreview content={content} />);

    const list = screen.getByRole("list");
    expect(list.tagName).toBe("OL");
  });

  it("renders blockquotes with styling", () => {
    const content = "> This is a quote";
    render(<MarkdownPreview content={content} />);

    const blockquote = screen.getByText("This is a quote").closest("blockquote");
    expect(blockquote).toHaveClass("border-l-4");
  });
});
