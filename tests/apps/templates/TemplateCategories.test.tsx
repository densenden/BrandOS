/**
 * TemplateCategories Component Tests
 *
 * Tests for the category tabs component.
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TemplateCategories } from "@/components/apps/templates/TemplateCategories";
import type { TemplateCategory } from "@/lib/mockTemplates";

describe("TemplateCategories", () => {
  const defaultProps = {
    activeCategory: "email" as TemplateCategory,
    onCategoryChange: vi.fn(),
  };

  it("renders all category tabs", () => {
    render(<TemplateCategories {...defaultProps} />);

    expect(screen.getByRole("tab", { name: /email/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /social/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /presentation/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /document/i })).toBeInTheDocument();
  });

  it("shows active state for selected category", () => {
    render(<TemplateCategories {...defaultProps} activeCategory="social" />);

    const socialTab = screen.getByRole("tab", { name: /social/i });
    expect(socialTab).toHaveAttribute("aria-selected", "true");
  });

  it("calls onCategoryChange when tab is clicked", () => {
    const onCategoryChange = vi.fn();
    render(
      <TemplateCategories
        {...defaultProps}
        onCategoryChange={onCategoryChange}
      />
    );

    fireEvent.click(screen.getByRole("tab", { name: /presentation/i }));
    expect(onCategoryChange).toHaveBeenCalledWith("presentation");
  });

  it("renders template counts for each category", () => {
    render(<TemplateCategories {...defaultProps} />);

    // Each category should have a count displayed
    const tabs = screen.getAllByRole("tab");
    tabs.forEach((tab) => {
      // Each tab should contain a number (the count)
      expect(tab.textContent).toMatch(/\d+/);
    });
  });

  it("applies accessible roles", () => {
    render(<TemplateCategories {...defaultProps} />);

    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(4);
  });
});
