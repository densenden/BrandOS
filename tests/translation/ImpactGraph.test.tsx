/**
 * Tests for ImpactGraph Component
 *
 * Tests the three-column dependency visualization component.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ImpactGraph } from "@/components/translation/ImpactGraph";

// Mock getBoundingClientRect for SVG line positioning
beforeEach(() => {
  Element.prototype.getBoundingClientRect = vi.fn(() => ({
    x: 0,
    y: 0,
    width: 100,
    height: 40,
    top: 0,
    right: 100,
    bottom: 40,
    left: 0,
    toJSON: () => {},
  }));
});

describe("ImpactGraph", () => {
  it("renders three column headers", () => {
    render(<ImpactGraph />);

    expect(screen.getByText("Brand Documents")).toBeInTheDocument();
    expect(screen.getByText("Rulesets")).toBeInTheDocument();
    expect(screen.getByText("Connected Apps")).toBeInTheDocument();
  });

  it("renders all brand documents", () => {
    render(<ImpactGraph />);

    expect(screen.getByTestId("impact-node-Values.md")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-Narrative.md")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-Tone.md")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-VisualCodes.md")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-Governance.md")).toBeInTheDocument();
  });

  it("renders all rulesets", () => {
    render(<ImpactGraph />);

    expect(screen.getByTestId("impact-node-tone-ruleset")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-visual-ruleset")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-prompt-library")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-template-tokens")).toBeInTheDocument();
  });

  it("renders all connected apps", () => {
    render(<ImpactGraph />);

    expect(screen.getByTestId("impact-node-ask-brand")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-brand-writing")).toBeInTheDocument();
    expect(screen.getByTestId("impact-node-template-studio")).toBeInTheDocument();
  });

  it("calls onRulesetClick when a ruleset is clicked", () => {
    const onRulesetClick = vi.fn();
    render(<ImpactGraph onRulesetClick={onRulesetClick} />);

    fireEvent.click(screen.getByTestId("impact-node-tone-ruleset"));
    expect(onRulesetClick).toHaveBeenCalledWith("tone-ruleset");
  });

  it("renders SVG for connection lines", () => {
    const { container } = render(<ImpactGraph />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("renders gradient definitions for connection lines", () => {
    const { container } = render(<ImpactGraph />);
    const linearGradient = container.querySelector("#lineGradient");
    expect(linearGradient).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<ImpactGraph className="custom-class" />);
    const graphContainer = container.firstChild;
    expect(graphContainer).toHaveClass("custom-class");
  });

  it("has three-column grid layout", () => {
    const { container } = render(<ImpactGraph />);
    const grid = container.querySelector(".grid");
    expect(grid).toHaveClass("md:grid-cols-3");
  });
});
