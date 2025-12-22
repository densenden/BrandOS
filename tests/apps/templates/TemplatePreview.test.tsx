/**
 * TemplatePreview Component Tests
 *
 * Tests for the template preview modal.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { TemplatePreview } from "@/components/apps/templates/TemplatePreview";
import type { Template } from "@/lib/mockTemplates";

// Mock clipboard API
const mockClipboard = {
  writeText: vi.fn().mockResolvedValue(undefined),
};
Object.assign(navigator, { clipboard: mockClipboard });

describe("TemplatePreview", () => {
  const mockTemplate: Template = {
    id: "test-template",
    name: "Test Template",
    description: "A test template",
    content: `# Welcome

Hello [Name],

This is a **test template** with:
- Bullet point 1
- Bullet point 2

## Section

More content here.`,
    category: "email",
    usageCount: 10,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-12-15"),
  };

  const defaultProps = {
    template: mockTemplate,
    isOpen: true,
    onClose: vi.fn(),
    onUse: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders template name when open", () => {
    render(<TemplatePreview {...defaultProps} />);

    expect(screen.getByText("Test Template")).toBeInTheDocument();
  });

  it("does not render when closed", () => {
    render(<TemplatePreview {...defaultProps} isOpen={false} />);

    expect(screen.queryByText("Test Template")).not.toBeInTheDocument();
  });

  it("renders markdown content", () => {
    render(<TemplatePreview {...defaultProps} />);

    expect(screen.getByText("Welcome")).toBeInTheDocument();
    expect(screen.getByText(/Hello/)).toBeInTheDocument();
    expect(screen.getByText("Section")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const onClose = vi.fn();
    render(<TemplatePreview {...defaultProps} onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(onClose).toHaveBeenCalled();
  });

  it("copies content to clipboard when copy button is clicked", async () => {
    render(<TemplatePreview {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: /copy/i }));

    await waitFor(() => {
      expect(mockClipboard.writeText).toHaveBeenCalledWith(mockTemplate.content);
    });
  });

  it("shows category badge", () => {
    render(<TemplatePreview {...defaultProps} />);

    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("shows usage count", () => {
    render(<TemplatePreview {...defaultProps} />);

    expect(screen.getByText(/10 uses/)).toBeInTheDocument();
  });

  it("calls onUse when use template button is clicked", async () => {
    const onUse = vi.fn();
    render(<TemplatePreview {...defaultProps} onUse={onUse} />);

    fireEvent.click(screen.getByRole("button", { name: /use template/i }));

    await waitFor(() => {
      expect(onUse).toHaveBeenCalledWith(mockTemplate);
    });
  });
});
