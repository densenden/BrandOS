/**
 * AlignmentScore Component Tests
 *
 * Tests for the brand alignment score display component.
 */

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AlignmentScore, AlignmentBadge } from "@/components/apps/writing/AlignmentScore";

describe("AlignmentScore", () => {
  it("renders nothing when score is null", () => {
    const { container } = render(<AlignmentScore score={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders the score value", () => {
    render(<AlignmentScore score={85} />);
    expect(screen.getByText("85")).toBeInTheDocument();
  });

  it("shows 'Excellent' label for scores 80+", () => {
    render(<AlignmentScore score={85} />);
    expect(screen.getByText("Excellent")).toBeInTheDocument();
  });

  it("shows 'Needs Work' label for scores 50-79", () => {
    render(<AlignmentScore score={65} />);
    expect(screen.getByText("Needs Work")).toBeInTheDocument();
  });

  it("shows 'Low Alignment' label for scores below 50", () => {
    render(<AlignmentScore score={30} />);
    expect(screen.getByText("Low Alignment")).toBeInTheDocument();
  });

  it("rounds the score to nearest integer", () => {
    render(<AlignmentScore score={85.7} />);
    expect(screen.getByText("86")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <AlignmentScore score={80} className="custom-class" />
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("supports different size variants", () => {
    const { rerender, container } = render(<AlignmentScore score={80} size="sm" />);
    expect(container.querySelector(".w-12")).toBeInTheDocument();

    rerender(<AlignmentScore score={80} size="md" />);
    expect(container.querySelector(".w-20")).toBeInTheDocument();

    rerender(<AlignmentScore score={80} size="lg" />);
    expect(container.querySelector(".w-28")).toBeInTheDocument();
  });
});

describe("AlignmentBadge", () => {
  it("renders nothing when score is null", () => {
    const { container } = render(<AlignmentBadge score={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders the score as percentage", () => {
    render(<AlignmentBadge score={85} />);
    expect(screen.getByText("85%")).toBeInTheDocument();
  });

  it("shows appropriate label based on score", () => {
    const { rerender } = render(<AlignmentBadge score={85} />);
    expect(screen.getByText("Excellent")).toBeInTheDocument();

    rerender(<AlignmentBadge score={65} />);
    expect(screen.getByText("Needs Work")).toBeInTheDocument();

    rerender(<AlignmentBadge score={30} />);
    expect(screen.getByText("Low Alignment")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <AlignmentBadge score={80} className="custom-badge" />
    );
    expect(container.firstChild).toHaveClass("custom-badge");
  });
});
