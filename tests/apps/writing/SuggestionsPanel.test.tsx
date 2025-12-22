/**
 * SuggestionsPanel Component Tests
 *
 * Tests for the improvement suggestions display component.
 */

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SuggestionsPanel, SuggestionsCompact } from "@/components/apps/writing/SuggestionsPanel";
import type { WritingSuggestion } from "@/hooks/useWritingAssistant";

const mockSuggestions: WritingSuggestion[] = [
  { id: "1", text: "Consider using a more confident tone", category: "tone" },
  { id: "2", text: "Simplify this sentence for clarity", category: "clarity" },
  { id: "3", text: "Align with brand values", category: "brand" },
];

describe("SuggestionsPanel", () => {
  it("renders nothing when suggestions array is empty", () => {
    const { container } = render(<SuggestionsPanel suggestions={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders the header with correct count", () => {
    render(<SuggestionsPanel suggestions={mockSuggestions} />);
    expect(screen.getByText("Improvement Suggestions")).toBeInTheDocument();
    expect(screen.getByText("3 suggestions")).toBeInTheDocument();
  });

  it("shows singular 'suggestion' for single item", () => {
    render(<SuggestionsPanel suggestions={[mockSuggestions[0]]} />);
    expect(screen.getByText("1 suggestion")).toBeInTheDocument();
  });

  it("renders all suggestion items", () => {
    render(<SuggestionsPanel suggestions={mockSuggestions} />);
    expect(screen.getByText("Consider using a more confident tone")).toBeInTheDocument();
    expect(screen.getByText("Simplify this sentence for clarity")).toBeInTheDocument();
    expect(screen.getByText("Align with brand values")).toBeInTheDocument();
  });

  it("displays category badges", () => {
    render(<SuggestionsPanel suggestions={mockSuggestions} />);
    expect(screen.getByText("Tone")).toBeInTheDocument();
    expect(screen.getByText("Clarity")).toBeInTheDocument();
    expect(screen.getByText("Brand")).toBeInTheDocument();
  });

  it("calls onSuggestionClick when suggestion is clicked", () => {
    const handleClick = vi.fn();
    render(
      <SuggestionsPanel
        suggestions={mockSuggestions}
        onSuggestionClick={handleClick}
      />
    );

    fireEvent.click(screen.getByText("Consider using a more confident tone"));
    expect(handleClick).toHaveBeenCalledWith(mockSuggestions[0]);
  });

  it("applies custom className", () => {
    const { container } = render(
      <SuggestionsPanel
        suggestions={mockSuggestions}
        className="custom-panel"
      />
    );
    expect(container.firstChild).toHaveClass("custom-panel");
  });
});

describe("SuggestionsCompact", () => {
  it("renders nothing when suggestions array is empty", () => {
    const { container } = render(<SuggestionsCompact suggestions={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("groups suggestions by category", () => {
    render(<SuggestionsCompact suggestions={mockSuggestions} />);
    expect(screen.getByText("1 Tone")).toBeInTheDocument();
    expect(screen.getByText("1 Clarity")).toBeInTheDocument();
    expect(screen.getByText("1 Brand")).toBeInTheDocument();
  });

  it("shows count for multiple suggestions in same category", () => {
    const multipleTone: WritingSuggestion[] = [
      { id: "1", text: "Tone suggestion 1", category: "tone" },
      { id: "2", text: "Tone suggestion 2", category: "tone" },
    ];
    render(<SuggestionsCompact suggestions={multipleTone} />);
    expect(screen.getByText("2 Tone")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <SuggestionsCompact
        suggestions={mockSuggestions}
        className="compact-panel"
      />
    );
    expect(container.firstChild).toHaveClass("compact-panel");
  });
});
