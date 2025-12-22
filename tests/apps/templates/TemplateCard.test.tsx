/**
 * TemplateCard Component Tests
 *
 * Tests for the template card component.
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TemplateCard } from "@/components/apps/templates/TemplateCard";
import type { Template } from "@/lib/mockTemplates";

describe("TemplateCard", () => {
  const mockTemplate: Template = {
    id: "test-template",
    name: "Test Template",
    description: "A test template for unit testing",
    content: "# Test Content\n\nThis is test content.",
    category: "email",
    usageCount: 42,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-12-15"),
  };

  const defaultProps = {
    template: mockTemplate,
    onPreview: vi.fn(),
    onUse: vi.fn(),
  };

  it("renders template name and description", () => {
    render(<TemplateCard {...defaultProps} />);

    expect(screen.getByText("Test Template")).toBeInTheDocument();
    expect(
      screen.getByText("A test template for unit testing")
    ).toBeInTheDocument();
  });

  it("displays usage count badge", () => {
    render(<TemplateCard {...defaultProps} />);

    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("calls onPreview when preview button is clicked", () => {
    const onPreview = vi.fn();
    render(<TemplateCard {...defaultProps} onPreview={onPreview} />);

    fireEvent.click(screen.getByRole("button", { name: /preview/i }));
    expect(onPreview).toHaveBeenCalledWith(mockTemplate);
  });

  it("calls onUse when use button is clicked", () => {
    const onUse = vi.fn();
    render(<TemplateCard {...defaultProps} onUse={onUse} />);

    fireEvent.click(screen.getByRole("button", { name: /use/i }));
    expect(onUse).toHaveBeenCalledWith(mockTemplate);
  });

  it("shows preview text from content", () => {
    render(<TemplateCard {...defaultProps} />);

    // Should show beginning of content (excluding headers)
    expect(screen.getByText(/This is test content/)).toBeInTheDocument();
  });

  it("displays last updated date", () => {
    render(<TemplateCard {...defaultProps} />);

    // Should show formatted date
    expect(screen.getByText(/Updated/)).toBeInTheDocument();
  });
});
