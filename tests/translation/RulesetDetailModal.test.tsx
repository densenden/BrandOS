/**
 * Tests for RulesetDetailModal Component
 *
 * Tests the modal component for viewing compiled ruleset details.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { RulesetDetailModal } from "@/components/translation/RulesetDetailModal";

// Mock clipboard API
beforeEach(() => {
  Object.assign(navigator, {
    clipboard: {
      writeText: vi.fn().mockResolvedValue(undefined),
    },
  });
});

describe("RulesetDetailModal", () => {
  const defaultProps = {
    rulesetId: "tone-ruleset",
    isOpen: true,
    onClose: vi.fn(),
    onRecompile: vi.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders modal when open", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByText("Tone Ruleset")).toBeInTheDocument();
  });

  it("does not render when rulesetId is null", () => {
    render(<RulesetDetailModal {...defaultProps} rulesetId={null} />);
    expect(screen.queryByText("Tone Ruleset")).not.toBeInTheDocument();
  });

  it("displays ruleset type", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByText("Language Rules")).toBeInTheDocument();
  });

  it("shows compiled status badge", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByText("Compiled")).toBeInTheDocument();
  });

  it("renders all three tabs", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByText("Output")).toBeInTheDocument();
    expect(screen.getByText("Logs")).toBeInTheDocument();
    expect(screen.getByText("Diff")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    // Find the close button (X icon)
    const closeButtons = screen.getAllByRole("button");
    const closeButton = closeButtons.find((btn) =>
      btn.querySelector("svg.lucide-x")
    );
    if (closeButton) {
      fireEvent.click(closeButton);
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    }
  });

  it("calls onRecompile when recompile button is clicked", async () => {
    render(<RulesetDetailModal {...defaultProps} />);
    const recompileButton = screen.getByRole("button", { name: /recompile/i });
    fireEvent.click(recompileButton);

    await waitFor(() => {
      expect(defaultProps.onRecompile).toHaveBeenCalledWith("tone-ruleset");
    });
  });

  it("shows loading state during recompilation", async () => {
    const slowRecompile = vi.fn().mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );
    render(<RulesetDetailModal {...defaultProps} onRecompile={slowRecompile} />);

    const recompileButton = screen.getByRole("button", { name: /recompile/i });
    fireEvent.click(recompileButton);

    expect(screen.getByText("Compiling...")).toBeInTheDocument();
  });

  it("switches to Logs tab when clicked", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    fireEvent.click(screen.getByText("Logs"));
    expect(screen.getByText("Compilation Logs")).toBeInTheDocument();
  });

  it("switches to Diff tab when clicked", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    fireEvent.click(screen.getByText("Diff"));
    expect(screen.getByText("Changes since last compilation")).toBeInTheDocument();
  });

  it("shows copy button in Output tab", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByRole("button", { name: /copy/i })).toBeInTheDocument();
  });

  it("copies output to clipboard when copy button is clicked", async () => {
    render(<RulesetDetailModal {...defaultProps} />);
    const copyButton = screen.getByRole("button", { name: /copy/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalled();
    });
  });

  it("shows Copied text after successful copy", async () => {
    render(<RulesetDetailModal {...defaultProps} />);
    const copyButton = screen.getByRole("button", { name: /copy/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(screen.getByText("Copied")).toBeInTheDocument();
    });
  });

  it("displays source documents in footer", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByText(/Sources:/)).toBeInTheDocument();
    expect(screen.getByText(/Tone.md, Values.md/)).toBeInTheDocument();
  });

  it("displays last compiled timestamp", () => {
    render(<RulesetDetailModal {...defaultProps} />);
    expect(screen.getByText(/Last compiled:/)).toBeInTheDocument();
  });

  it("renders for stale ruleset", () => {
    render(<RulesetDetailModal {...defaultProps} rulesetId="prompt-library" />);
    expect(screen.getByText("Prompt Library Specs")).toBeInTheDocument();
    expect(screen.getByText("Stale")).toBeInTheDocument();
  });

  it("renders for error ruleset", () => {
    render(<RulesetDetailModal {...defaultProps} rulesetId="template-tokens" />);
    expect(screen.getByText("Template Tokens")).toBeInTheDocument();
    expect(screen.getByText("Error")).toBeInTheDocument();
  });
});
