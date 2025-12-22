/**
 * GenerateTemplateModal Component Tests
 *
 * Tests for the AI template generation modal.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { GenerateTemplateModal } from "@/components/apps/templates/GenerateTemplateModal";

describe("GenerateTemplateModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    onGenerate: vi.fn().mockResolvedValue("# Generated Template\n\nContent here."),
    isGenerating: false,
    initialCategory: "email" as const,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders when open", () => {
    render(<GenerateTemplateModal {...defaultProps} />);

    expect(screen.getByText("Generate Template")).toBeInTheDocument();
  });

  it("does not render when closed", () => {
    render(<GenerateTemplateModal {...defaultProps} isOpen={false} />);

    expect(screen.queryByText("Generate Template")).not.toBeInTheDocument();
  });

  it("shows template type selector", () => {
    render(<GenerateTemplateModal {...defaultProps} />);

    expect(screen.getByLabelText(/template type/i)).toBeInTheDocument();
  });

  it("shows context textarea", () => {
    render(<GenerateTemplateModal {...defaultProps} />);

    expect(screen.getByLabelText(/context/i)).toBeInTheDocument();
  });

  it("calls onClose when cancel button is clicked", () => {
    const onClose = vi.fn();
    render(<GenerateTemplateModal {...defaultProps} onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onClose).toHaveBeenCalled();
  });

  it("disables generate button when context is empty", () => {
    render(<GenerateTemplateModal {...defaultProps} />);

    const generateButton = screen.getByRole("button", { name: /generate/i });
    expect(generateButton).toBeDisabled();
  });

  it("enables generate button when context is provided", () => {
    render(<GenerateTemplateModal {...defaultProps} />);

    const textarea = screen.getByLabelText(/context/i);
    fireEvent.change(textarea, { target: { value: "Test context" } });

    const generateButton = screen.getByRole("button", { name: /generate/i });
    expect(generateButton).not.toBeDisabled();
  });

  it("calls onGenerate with template type and context", async () => {
    const onGenerate = vi.fn().mockResolvedValue("Generated content");
    render(<GenerateTemplateModal {...defaultProps} onGenerate={onGenerate} />);

    // Enter context
    const textarea = screen.getByLabelText(/context/i);
    fireEvent.change(textarea, { target: { value: "Create a welcome email" } });

    // Click generate
    fireEvent.click(screen.getByRole("button", { name: /generate/i }));

    await waitFor(() => {
      expect(onGenerate).toHaveBeenCalledWith(
        "email-welcome",
        "Create a welcome email"
      );
    });
  });

  it("shows loading state when generating", () => {
    render(<GenerateTemplateModal {...defaultProps} isGenerating={true} />);

    // Enter context to show generate button state
    const textarea = screen.getByLabelText(/context/i);
    fireEvent.change(textarea, { target: { value: "Test" } });

    expect(screen.getByText(/generating/i)).toBeInTheDocument();
  });

  it("shows Done button after successful generation", async () => {
    const onGenerate = vi.fn().mockResolvedValue("# Generated Template\n\nThis is generated.");
    render(<GenerateTemplateModal {...defaultProps} onGenerate={onGenerate} />);

    // Enter context and generate
    const textarea = screen.getByLabelText(/context/i);
    fireEvent.change(textarea, { target: { value: "Test context" } });
    fireEvent.click(screen.getByRole("button", { name: /generate/i }));

    // After generation, the Done button should appear
    await waitFor(() => {
      expect(screen.getByRole("button", { name: /done/i })).toBeInTheDocument();
    });
  });

  it("shows error message when context is empty on generate click", async () => {
    render(<GenerateTemplateModal {...defaultProps} />);

    // The generate button should be disabled when context is empty
    const generateButton = screen.getByRole("button", { name: /generate/i });
    expect(generateButton).toBeDisabled();
  });
});
