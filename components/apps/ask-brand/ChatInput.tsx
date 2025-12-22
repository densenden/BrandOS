"use client";

/**
 * ChatInput Component
 *
 * Text input area for the Ask Brand chat interface.
 * Supports multi-line input and Cmd/Ctrl+Enter to send.
 */
import React, { useCallback, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  /** Current input value */
  value: string;
  /** Callback when input changes */
  onChange: (value: string) => void;
  /** Callback when user submits message */
  onSend: () => void;
  /** Whether input is disabled (during streaming) */
  disabled?: boolean;
  /** Whether a message is being sent */
  isLoading?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Optional additional CSS classes */
  className?: string;
}

/**
 * ChatInput - Multi-line input with send button
 */
export function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
  isLoading = false,
  placeholder = "Ask about your brand guidelines...",
  className,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /**
   * Auto-resize textarea based on content
   */
  const autoResize = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, []);

  // Auto-resize on value change
  useEffect(() => {
    autoResize();
  }, [value, autoResize]);

  /**
   * Handle input change
   */
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  /**
   * Handle keyboard shortcuts
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      // Cmd/Ctrl + Enter to send
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        if (!disabled && value.trim()) {
          onSend();
        }
      }
    },
    [onSend, disabled, value]
  );

  /**
   * Handle send button click
   */
  const handleSend = useCallback(() => {
    if (!disabled && value.trim()) {
      onSend();
    }
  }, [onSend, disabled, value]);

  // Focus input when not disabled
  useEffect(() => {
    if (!disabled && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div
      className={cn(
        "flex items-end gap-2 p-3",
        "glass-primary rounded-xl",
        className
      )}
    >
      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder={placeholder}
        rows={1}
        className={cn(
          "flex-1 resize-none",
          "bg-transparent border-none",
          "text-sm text-foreground",
          "placeholder:text-muted-foreground/60",
          "focus:outline-none focus:ring-0",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "min-h-[24px] max-h-[120px]"
        )}
        aria-label="Message input"
      />

      {/* Send button */}
      <Button
        variant="default"
        size="icon-sm"
        onClick={handleSend}
        disabled={!canSend}
        className={cn(
          "flex-shrink-0",
          "transition-all duration-150",
          !canSend && "opacity-50"
        )}
        aria-label={isLoading ? "Sending message" : "Send message"}
      >
        {isLoading ? (
          <Spinner size="sm" className="text-primary-foreground" />
        ) : (
          <Send className="w-4 h-4" />
        )}
      </Button>
    </div>
  );
}
