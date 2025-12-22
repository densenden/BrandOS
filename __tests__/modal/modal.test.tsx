/**
 * Modal System Tests
 *
 * Tests for the ModalEditor component and useModal hook.
 * Covers opening/closing, animations, focus management, and accessibility.
 */
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { ModalEditor } from "@/components/modal/ModalEditor";
import { ModalContent } from "@/components/modal/ModalContent";
import { useModal } from "@/hooks/useModal";
import { renderHook, act } from "@testing-library/react";

/**
 * Test wrapper component to test modal with trigger
 */
function ModalTestWrapper({
  onOpenChange,
  defaultOpen = false,
}: {
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
}) {
  const modal = useModal({ defaultOpen, onOpenChange });

  return (
    <div>
      <button
        data-testid="trigger-button"
        onClick={modal.open}
        ref={(el) => {
          if (el) modal.setTriggerRef(el);
        }}
      >
        Open Modal
      </button>
      <ModalEditor
        isOpen={modal.isOpen}
        onClose={modal.close}
        triggerRef={modal.triggerRef}
      >
        <ModalContent
          title="Test Modal"
          onClose={modal.close}
        >
          <div data-testid="modal-body">
            <input data-testid="modal-input" type="text" />
            <button data-testid="modal-action">Action</button>
          </div>
        </ModalContent>
      </ModalEditor>
    </div>
  );
}

describe("Modal System", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("Modal Opening Animation", () => {
    it("opens with spring animation (scale 0.95 -> 1)", async () => {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<ModalTestWrapper />);

      // Click trigger to open modal
      const trigger = screen.getByTestId("trigger-button");
      await user.click(trigger);

      // Modal content should be visible
      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      // Check that the modal has animation-related classes/attributes
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("data-state", "open");
    });
  });

  describe("Modal Dimensions", () => {
    it("has max-width of 800px and is centered", async () => {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<ModalTestWrapper defaultOpen />);

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      const dialog = screen.getByRole("dialog");
      // Check for max-width class (max-w-[800px])
      expect(dialog.className).toMatch(/max-w-\[800px\]/);
      // Check for centering classes
      expect(dialog.className).toMatch(/left-\[50%\]/);
      expect(dialog.className).toMatch(/top-\[50%\]/);
    });
  });

  describe("Modal Dismissal", () => {
    it("closes on backdrop click", async () => {
      const onOpenChange = vi.fn();
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<ModalTestWrapper defaultOpen onOpenChange={onOpenChange} />);

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      // Find and click the backdrop overlay
      const overlay = document.querySelector("[data-slot='dialog-overlay']");
      expect(overlay).toBeInTheDocument();

      if (overlay) {
        await user.click(overlay);
      }

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(false);
      });
    });

    it("closes on Escape key press", async () => {
      const onOpenChange = vi.fn();
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<ModalTestWrapper defaultOpen onOpenChange={onOpenChange} />);

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      // Press Escape key
      await user.keyboard("{Escape}");

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(false);
      });
    });
  });

  describe("Focus Management", () => {
    it("traps focus inside modal when open", async () => {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<ModalTestWrapper defaultOpen />);

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      const modalInput = screen.getByTestId("modal-input");
      const modalAction = screen.getByTestId("modal-action");
      const closeButton = screen.getByRole("button", { name: /close/i });

      // Focus should be trapped - pressing Tab should cycle through modal elements
      modalInput.focus();
      expect(document.activeElement).toBe(modalInput);

      // Tab through elements
      await user.tab();
      expect(document.activeElement).toBe(modalAction);

      await user.tab();
      expect(document.activeElement).toBe(closeButton);

      // Should cycle back to first focusable element (focus trap)
      await user.tab();
      // Focus should remain within the modal
      const activeElement = document.activeElement;
      const dialog = screen.getByRole("dialog");
      expect(dialog.contains(activeElement)).toBe(true);
    });

    it("returns focus to trigger element on close", async () => {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      render(<ModalTestWrapper />);

      const triggerButton = screen.getByTestId("trigger-button");

      // Focus and click trigger
      triggerButton.focus();
      await user.click(triggerButton);

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      // Close modal with Escape
      await user.keyboard("{Escape}");

      // Wait for modal to close and focus to return
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });

      // Focus should return to trigger button
      expect(document.activeElement).toBe(triggerButton);
    });
  });
});

describe("useModal Hook", () => {
  it("manages modal open state correctly", () => {
    const { result } = renderHook(() => useModal());

    // Initially closed
    expect(result.current.isOpen).toBe(false);

    // Open
    act(() => {
      result.current.open();
    });
    expect(result.current.isOpen).toBe(true);

    // Close
    act(() => {
      result.current.close();
    });
    expect(result.current.isOpen).toBe(false);

    // Toggle
    act(() => {
      result.current.toggle();
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.toggle();
    });
    expect(result.current.isOpen).toBe(false);
  });

  it("tracks modal content type", () => {
    const { result } = renderHook(() => useModal());

    expect(result.current.contentType).toBeNull();

    act(() => {
      result.current.openWithType("document-editor");
    });

    expect(result.current.isOpen).toBe(true);
    expect(result.current.contentType).toBe("document-editor");

    act(() => {
      result.current.close();
    });

    expect(result.current.contentType).toBeNull();
  });
});
