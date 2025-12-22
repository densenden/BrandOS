"use client";

/**
 * ModalContent Component
 *
 * Provides structured content slots for the ModalEditor:
 * - Header area: title, description, close button
 * - Body area: scrollable content slot
 * - Footer area: action buttons slot
 *
 * Uses placeholder content for V1; actual editors will be implemented
 * in future phases.
 */
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalContentProps {
  /** Modal title displayed in the header */
  title: string;
  /** Optional description/subtitle */
  description?: string;
  /** Main content of the modal */
  children: React.ReactNode;
  /** Footer content (action buttons) */
  footer?: React.ReactNode;
  /** Callback when close button is clicked */
  onClose?: () => void;
  /** Whether to show the close button (default: true) */
  showCloseButton?: boolean;
  /** Additional class names for the content wrapper */
  className?: string;
  /** Additional class names for the body section */
  bodyClassName?: string;
}

/**
 * ModalContent - Structured content layout for modals.
 *
 * @example
 * ```tsx
 * <ModalContent
 *   title="Edit Document"
 *   description="Make changes to your brand document"
 *   footer={
 *     <>
 *       <Button variant="outline" onClick={onCancel}>Cancel</Button>
 *       <Button onClick={onSave}>Save Changes</Button>
 *     </>
 *   }
 *   onClose={handleClose}
 * >
 *   <DocumentEditor document={document} />
 * </ModalContent>
 * ```
 */
export function ModalContent({
  title,
  description,
  children,
  footer,
  onClose,
  showCloseButton = true,
  className,
  bodyClassName,
}: ModalContentProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {/* Header */}
      <ModalHeader
        title={title}
        description={description}
        onClose={onClose}
        showCloseButton={showCloseButton}
      />

      {/* Body - scrollable content area */}
      <ModalBody className={bodyClassName}>{children}</ModalBody>

      {/* Footer - action buttons */}
      {footer && <ModalFooter>{footer}</ModalFooter>}
    </div>
  );
}

/**
 * ModalHeader - Header section with title, description, and close button.
 */
interface ModalHeaderProps {
  title: string;
  description?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
  className?: string;
}

export function ModalHeader({
  title,
  description,
  onClose,
  showCloseButton = true,
  className,
}: ModalHeaderProps) {
  return (
    <div
      data-slot="modal-header"
      className={cn(
        "flex items-start justify-between gap-4 p-6 pb-4",
        "border-b border-border/50",
        className
      )}
    >
      <div className="flex flex-col gap-1.5">
        <DialogPrimitive.Title
          className={cn(
            "text-lg font-medium leading-none tracking-tight",
            "text-foreground"
          )}
        >
          {title}
        </DialogPrimitive.Title>
        {description && (
          <DialogPrimitive.Description
            className={cn("text-sm text-muted-foreground")}
          >
            {description}
          </DialogPrimitive.Description>
        )}
      </div>

      {showCloseButton && (
        <DialogPrimitive.Close
          onClick={onClose}
          className={cn(
            "rounded-sm opacity-70 transition-opacity",
            "hover:opacity-100",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            "disabled:pointer-events-none",
            "data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          )}
        >
          <XIcon className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

/**
 * ModalBody - Scrollable content area.
 */
interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function ModalBody({ children, className }: ModalBodyProps) {
  return (
    <div
      data-slot="modal-body"
      className={cn(
        "flex-1 overflow-y-auto p-6",
        "min-h-[100px] max-h-[60vh]",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * ModalFooter - Action buttons area.
 */
interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function ModalFooter({ children, className }: ModalFooterProps) {
  return (
    <div
      data-slot="modal-footer"
      className={cn(
        "flex flex-col-reverse gap-2 p-6 pt-4",
        "border-t border-border/50",
        "sm:flex-row sm:justify-end",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * ModalPlaceholder - Placeholder content for V1 development.
 *
 * Use this to display placeholder content in modals before
 * actual editors are implemented.
 */
interface ModalPlaceholderProps {
  /** Type of content this placeholder represents */
  type?: "document-editor" | "version-history" | "settings" | "preview";
  /** Optional message to display */
  message?: string;
  className?: string;
}

export function ModalPlaceholder({
  type = "document-editor",
  message,
  className,
}: ModalPlaceholderProps) {
  const typeLabels: Record<string, string> = {
    "document-editor": "Document Editor",
    "version-history": "Version History",
    settings: "Settings",
    preview: "Preview",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-12",
        "text-center text-muted-foreground",
        className
      )}
    >
      <div className="text-4xl opacity-50">
        {type === "document-editor" && "📝"}
        {type === "version-history" && "📜"}
        {type === "settings" && "⚙️"}
        {type === "preview" && "👁️"}
      </div>
      <div>
        <p className="text-sm font-medium">
          {typeLabels[type] || "Content"} Coming Soon
        </p>
        <p className="text-xs mt-1">
          {message || "This feature will be available in a future phase."}
        </p>
      </div>
    </div>
  );
}
