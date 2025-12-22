/**
 * Tests for ImpactNode Component
 *
 * Tests the individual node component used in the Impact Graph.
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ImpactNode } from "@/components/translation/ImpactNode";

describe("ImpactNode", () => {
  const defaultProps = {
    id: "Values.md",
    name: "Values.md",
    type: "document" as const,
    status: "active" as const,
  };

  it("renders with correct name", () => {
    render(<ImpactNode {...defaultProps} />);
    expect(screen.getByText("Values.md")).toBeInTheDocument();
  });

  it("renders with correct test id", () => {
    render(<ImpactNode {...defaultProps} />);
    expect(screen.getByTestId("impact-node-Values.md")).toBeInTheDocument();
  });

  it("calls onClick handler when clicked", () => {
    const onClick = vi.fn();
    render(<ImpactNode {...defaultProps} onClick={onClick} />);

    fireEvent.click(screen.getByTestId("impact-node-Values.md"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls onMouseEnter handler when hovered", () => {
    const onMouseEnter = vi.fn();
    render(<ImpactNode {...defaultProps} onMouseEnter={onMouseEnter} />);

    fireEvent.mouseEnter(screen.getByTestId("impact-node-Values.md"));
    expect(onMouseEnter).toHaveBeenCalledTimes(1);
  });

  it("calls onMouseLeave handler when hover ends", () => {
    const onMouseLeave = vi.fn();
    render(<ImpactNode {...defaultProps} onMouseLeave={onMouseLeave} />);

    fireEvent.mouseLeave(screen.getByTestId("impact-node-Values.md"));
    expect(onMouseLeave).toHaveBeenCalledTimes(1);
  });

  it("renders document type with correct styling", () => {
    render(<ImpactNode {...defaultProps} type="document" />);
    const button = screen.getByTestId("impact-node-Values.md");
    expect(button).toHaveClass("border-l-primary");
  });

  it("renders ruleset type with correct styling", () => {
    render(
      <ImpactNode
        id="tone-ruleset"
        name="Tone Ruleset"
        type="ruleset"
        status="compiled"
      />
    );
    const button = screen.getByTestId("impact-node-tone-ruleset");
    expect(button).toHaveClass("border-l-accent");
  });

  it("renders app type with correct styling", () => {
    render(
      <ImpactNode
        id="ask-brand"
        name="Ask Brand"
        type="app"
        status="synced"
      />
    );
    const button = screen.getByTestId("impact-node-ask-brand");
    expect(button).toHaveClass("border-l-secondary");
  });

  it("renders status dot", () => {
    render(<ImpactNode {...defaultProps} />);
    // The status dot is aria-hidden so we check it exists as a div with the dot classes
    const button = screen.getByTestId("impact-node-Values.md");
    const statusDot = button.querySelector(".rounded-full.w-2.h-2");
    expect(statusDot).toBeInTheDocument();
  });

  it("applies highlighted styling when isHighlighted is true", () => {
    render(<ImpactNode {...defaultProps} isHighlighted={true} />);
    const button = screen.getByTestId("impact-node-Values.md");
    expect(button).toHaveClass("shadow-lg");
  });

  it("has correct aria-label with status", () => {
    render(<ImpactNode {...defaultProps} />);
    const button = screen.getByTestId("impact-node-Values.md");
    expect(button).toHaveAttribute("aria-label", "Values.md, document, status: active");
  });

  it("renders different statuses correctly", () => {
    const statuses = ["synced", "needs-review", "compiling", "error", "compiled", "stale"] as const;

    statuses.forEach((status) => {
      const { unmount } = render(
        <ImpactNode
          id={`test-${status}`}
          name={`Test ${status}`}
          type="app"
          status={status}
        />
      );
      expect(screen.getByTestId(`impact-node-test-${status}`)).toBeInTheDocument();
      unmount();
    });
  });
});
