"use client";

/**
 * ModalEditor Component
 *
 * A modal dialog component with frosted glass backdrop and spring animations.
 * Built on top of shadcn Dialog (Radix UI) with custom styling and focus management.
 *
 * Features:
 * - Spring animation: scale 0.95 -> 1, opacity 0 -> 1
 * - Frosted glass backdrop: blur(16px), rgba(0,0,0,0.6)
 * - Max-width: 800px, centered
 * - Focus trap and restoration
 * - Multiple dismissal methods (backdrop, Escape, close button)
 * - Integration with ModalContext for global state tracking
 */
import * as React from "react";
import { useEffect, useCallback, useRef, useContext } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";

/**
 * Inline ModalContext to avoid circular dependencies.
 * Components can also use the full ModalContext from contexts/ModalContext.tsx
 */
const ModalStateContext = React.createContext<{
  registerOpenModal?: () => void;
  registerClosedModal?: () => void;
} | null>(null);

interface ModalEditorProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback when the modal should close */
  onClose: () => void;
  /** Reference to the trigger element for focus restoration */
  triggerRef?: React.RefObject<HTMLElement | null>;
  /** Modal content */
  children: React.ReactNode;
  /** Additional class names for the modal content */
  className?: string;
  /** Whether clicking the backdrop closes the modal (default: true) */
  closeOnBackdropClick?: boolean;
  /** Whether pressing Escape closes the modal (default: true) */
  closeOnEscape?: boolean;
  /** Accessible title for screen readers (required for accessibility) */
  title?: string;
}

/**
 * Animation variants for the modal content
 */
const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
  },
};

/**
 * Animation variants for the backdrop
 */
const backdropVariants = {
  hidden: {
    opacity: 0,
    backdropFilter: "blur(0px)",
  },
  visible: {
    opacity: 1,
    backdropFilter: "blur(16px)",
  },
  exit: {
    opacity: 0,
    backdropFilter: "blur(0px)",
  },
};

/**
 * ModalEditor - Main modal component with frosted glass styling and animations.
 */
export function ModalEditor({
  isOpen,
  onClose,
  triggerRef,
  children,
  className,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  title = "Modal dialog",
}: ModalEditorProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Access modal context if available (for global state tracking)
  const modalContext = useContext(ModalStateContext);

  /**
   * Store the currently focused element when modal opens
   * for focus restoration on close
   */
  useEffect(() => {
    if (isOpen) {
      // Store trigger ref or current active element
      previousActiveElementRef.current =
        triggerRef?.current || (document.activeElement as HTMLElement);

      // Register modal as open with context
      modalContext?.registerOpenModal?.();
    } else {
      // Register modal as closed with context
      modalContext?.registerClosedModal?.();
    }
  }, [isOpen, triggerRef, modalContext]);

  /**
   * Restore focus to trigger element when modal closes
   */
  useEffect(() => {
    if (!isOpen && previousActiveElementRef.current) {
      // Small delay to ensure modal is fully closed
      const timer = setTimeout(() => {
        previousActiveElementRef.current?.focus();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  /**
   * Handle open state change from Radix Dialog
   */
  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        onClose();
      }
    },
    [onClose]
  );

  /**
   * Handle backdrop click
   */
  const handleBackdropClick = useCallback(
    (event: React.MouseEvent) => {
      // Only close if clicking the backdrop itself, not its children
      if (event.target === event.currentTarget && closeOnBackdropClick) {
        onClose();
      }
    },
    [closeOnBackdropClick, onClose]
  );

  /**
   * Handle escape key - Radix handles this automatically,
   * but we can disable it via escapeKeyDownEvent
   */
  const handleEscapeKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!closeOnEscape) {
        event.preventDefault();
      }
    },
    [closeOnEscape]
  );

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={handleOpenChange}>
      <AnimatePresence mode="wait">
        {isOpen && (
          <DialogPrimitive.Portal forceMount>
            {/* Frosted glass backdrop */}
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                data-slot="dialog-overlay"
                className="fixed inset-0 z-50"
                style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.25 }}
                onClick={handleBackdropClick}
              />
            </DialogPrimitive.Overlay>

            {/* Modal content */}
            <DialogPrimitive.Content
              asChild
              forceMount
              onEscapeKeyDown={handleEscapeKeyDown}
              aria-describedby={undefined}
            >
              <motion.div
                ref={contentRef}
                data-slot="dialog-content"
                data-state="open"
                className={cn(
                  // Positioning
                  "fixed left-[50%] top-[50%] z-50",
                  // Sizing
                  "w-full max-w-[800px] max-h-[90vh]",
                  // Glass styling
                  "glass-light",
                  // Border and shadow
                  "rounded-lg shadow-lg",
                  // Layout
                  "overflow-hidden",
                  // Focus outline
                  "outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  className
                )}
                style={{
                  // Center the modal
                  x: "-50%",
                  y: "-50%",
                }}
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={springs.smooth}
              >
                <VisuallyHidden>
                  <DialogPrimitive.Title>{title}</DialogPrimitive.Title>
                </VisuallyHidden>
                {children}
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
