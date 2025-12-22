"use client";

/**
 * MarkdownEditor Component
 *
 * Textarea-based markdown editor with:
 * - Monospace font (Fira Code)
 * - Line numbers display
 * - Auto-resize to content
 * - Minimum height 300px, max-height 60vh
 */
import React, { useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface MarkdownEditorProps {
  /** Current content value */
  value: string;
  /** Callback when content changes */
  onChange: (value: string) => void;
  /** Optional placeholder text */
  placeholder?: string;
  /** Whether the editor is disabled */
  disabled?: boolean;
  /** Additional class names */
  className?: string;
}

/**
 * MarkdownEditor - A clean textarea for editing markdown content.
 */
export function MarkdownEditor({
  value,
  onChange,
  placeholder = "Start writing markdown...",
  disabled = false,
  className,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  /**
   * Auto-resize textarea to fit content
   */
  const autoResize = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Reset height to auto to get the correct scrollHeight
      textarea.style.height = "auto";
      // Set height to scrollHeight, but respect min/max constraints
      const newHeight = Math.max(300, Math.min(textarea.scrollHeight, window.innerHeight * 0.6));
      textarea.style.height = `${newHeight}px`;
    }
  }, []);

  /**
   * Sync line numbers scroll with textarea
   */
  const syncScroll = useCallback(() => {
    const textarea = textareaRef.current;
    const lineNumbers = lineNumbersRef.current;
    if (textarea && lineNumbers) {
      lineNumbers.scrollTop = textarea.scrollTop;
    }
  }, []);

  /**
   * Handle textarea content change
   */
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(event.target.value);
    },
    [onChange]
  );

  /**
   * Calculate line numbers based on content
   */
  const lineCount = value.split("\n").length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  /**
   * Auto-resize on content change
   */
  useEffect(() => {
    autoResize();
  }, [value, autoResize]);

  /**
   * Handle keyboard shortcuts
   */
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      // Tab key inserts 2 spaces instead of changing focus
      if (event.key === "Tab") {
        event.preventDefault();
        const textarea = textareaRef.current;
        if (textarea) {
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const newValue = value.substring(0, start) + "  " + value.substring(end);
          onChange(newValue);
          // Set cursor position after the inserted spaces
          requestAnimationFrame(() => {
            textarea.selectionStart = textarea.selectionEnd = start + 2;
          });
        }
      }
    },
    [value, onChange]
  );

  return (
    <div
      className={cn(
        "relative flex rounded-lg overflow-hidden",
        "border border-border/50",
        "bg-background/50",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {/* Line numbers */}
      <div
        ref={lineNumbersRef}
        className={cn(
          "flex-shrink-0 select-none overflow-hidden",
          "bg-muted/30 border-r border-border/30",
          "py-3 px-2",
          "text-right text-xs text-muted-foreground/50",
          "font-mono"
        )}
        style={{ minWidth: "3rem" }}
        aria-hidden="true"
      >
        {lineNumbers.map((num) => (
          <div key={num} className="leading-6">
            {num}
          </div>
        ))}
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onScroll={syncScroll}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck={false}
        className={cn(
          "flex-1 resize-none",
          "bg-transparent",
          "p-3",
          "text-sm leading-6",
          "font-mono",
          "text-foreground",
          "placeholder:text-muted-foreground/50",
          "outline-none",
          "focus:ring-0",
          "disabled:cursor-not-allowed"
        )}
        style={{
          minHeight: "300px",
          maxHeight: "60vh",
          fontFamily: "var(--font-fira-code), 'Fira Code', monospace",
          fontSize: "14px",
        }}
        aria-label="Markdown editor"
      />
    </div>
  );
}
