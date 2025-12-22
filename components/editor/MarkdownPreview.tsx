"use client";

/**
 * MarkdownPreview Component
 *
 * Live-rendered markdown using react-markdown with:
 * - Support for headings, lists, bold, italic, links, code blocks
 * - Typography styled with Inter font and proper heading hierarchy
 * - Scrollable container
 */
import React from "react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

interface MarkdownPreviewProps {
  /** Markdown content to render */
  content: string;
  /** Additional class names */
  className?: string;
}

/**
 * MarkdownPreview - Renders markdown content with proper styling.
 */
export function MarkdownPreview({ content, className }: MarkdownPreviewProps) {
  return (
    <div
      className={cn(
        "prose prose-sm max-w-none",
        "overflow-y-auto",
        "p-4",
        "min-h-[300px] max-h-[60vh]",
        // Custom prose styling for brand consistency
        "prose-headings:font-light prose-headings:tracking-wide",
        "prose-h1:text-2xl prose-h1:border-b prose-h1:border-border/30 prose-h1:pb-2",
        "prose-h2:text-xl prose-h2:mt-6",
        "prose-h3:text-lg prose-h3:mt-4",
        "prose-p:text-sm prose-p:leading-relaxed prose-p:text-foreground",
        "prose-li:text-sm prose-li:text-foreground",
        "prose-strong:font-medium prose-strong:text-foreground",
        "prose-a:text-primary prose-a:no-underline hover:prose-a:underline",
        "prose-code:text-xs prose-code:bg-muted/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono",
        "prose-pre:bg-muted/30 prose-pre:border prose-pre:border-border/30 prose-pre:rounded-lg",
        "prose-ul:my-2 prose-ol:my-2",
        "prose-hr:border-border/30",
        // Dark mode adjustments
        "dark:prose-invert",
        className
      )}
    >
      <ReactMarkdown
        components={{
          // Custom heading components for proper hierarchy
          h1: ({ children, ...props }) => (
            <h1 className="text-2xl font-light tracking-wide text-foreground border-b border-border/30 pb-2 mb-4" {...props}>
              {children}
            </h1>
          ),
          h2: ({ children, ...props }) => (
            <h2 className="text-xl font-light tracking-wide text-foreground mt-6 mb-3" {...props}>
              {children}
            </h2>
          ),
          h3: ({ children, ...props }) => (
            <h3 className="text-lg font-medium tracking-wide text-foreground mt-4 mb-2" {...props}>
              {children}
            </h3>
          ),
          // Custom paragraph styling
          p: ({ children, ...props }) => (
            <p className="text-sm leading-relaxed text-foreground mb-3" {...props}>
              {children}
            </p>
          ),
          // Custom list styling
          ul: ({ children, ...props }) => (
            <ul className="list-disc list-inside space-y-1 my-2 text-sm text-foreground" {...props}>
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol className="list-decimal list-inside space-y-1 my-2 text-sm text-foreground" {...props}>
              {children}
            </ol>
          ),
          li: ({ children, ...props }) => (
            <li className="text-sm text-foreground" {...props}>
              {children}
            </li>
          ),
          // Custom link styling
          a: ({ href, children, ...props }) => (
            <a
              href={href}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            >
              {children}
            </a>
          ),
          // Custom code styling
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            if (isInline) {
              return (
                <code
                  className="text-xs bg-muted/50 px-1.5 py-0.5 rounded font-mono text-foreground"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <code className={cn("font-mono text-xs", className)} {...props}>
                {children}
              </code>
            );
          },
          // Custom pre (code block) styling
          pre: ({ children, ...props }) => (
            <pre
              className="bg-muted/30 border border-border/30 rounded-lg p-4 overflow-x-auto my-4 font-mono text-xs"
              {...props}
            >
              {children}
            </pre>
          ),
          // Custom blockquote styling
          blockquote: ({ children, ...props }) => (
            <blockquote
              className="border-l-4 border-primary/30 pl-4 italic text-muted-foreground my-4"
              {...props}
            >
              {children}
            </blockquote>
          ),
          // Custom horizontal rule
          hr: (props) => <hr className="border-border/30 my-6" {...props} />,
          // Strong/bold text
          strong: ({ children, ...props }) => (
            <strong className="font-medium text-foreground" {...props}>
              {children}
            </strong>
          ),
          // Emphasis/italic text
          em: ({ children, ...props }) => (
            <em className="italic" {...props}>
              {children}
            </em>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
