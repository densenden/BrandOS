"use client";

/**
 * ChatInterface Component
 *
 * Main chat interface for Ask Brand app.
 * Displays messages with scrolling, auto-scroll, and glass styling.
 */
import React, { useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PulseLoader } from "@/components/ui/spinner";
import { staggerContainer, staggerItem, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ChatMessageWithId } from "@/hooks/useBrandChat";

interface ChatInterfaceProps {
  /** Messages to display */
  messages: ChatMessageWithId[];
  /** Whether a response is streaming */
  isStreaming?: boolean;
  /** Error from last request */
  error?: Error | null;
  /** Callback to retry failed request */
  onRetry?: () => void;
  /** Optional additional CSS classes */
  className?: string;
}

/**
 * Message bubble component
 */
function MessageBubble({
  message,
  isStreaming,
}: {
  message: ChatMessageWithId;
  isStreaming?: boolean;
}) {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";
  const isEmpty = message.content.length === 0;

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "flex gap-3 max-w-[85%]",
        isUser && "ml-auto flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full",
          "flex items-center justify-center",
          isUser ? "bg-primary/20" : "bg-muted"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-primary" />
        ) : (
          <Bot className="w-4 h-4 text-muted-foreground" />
        )}
      </div>

      {/* Message content */}
      <div
        className={cn(
          "rounded-2xl px-4 py-3",
          "text-sm leading-relaxed",
          isUser && "glass-primary bg-primary/10 text-foreground",
          isAssistant && "glass-light text-foreground"
        )}
      >
        {isEmpty && isStreaming ? (
          <PulseLoader className="py-1" />
        ) : (
          <div className="whitespace-pre-wrap break-words">
            {message.content}
            {isAssistant && isStreaming && !isEmpty && (
              <span className="inline-block w-1 h-4 ml-0.5 bg-primary animate-pulse" />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Error message component
 */
function ErrorMessage({
  error,
  onRetry,
}: {
  error: Error;
  onRetry?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn(
        "flex items-center gap-3 p-4 mx-auto max-w-md",
        "bg-destructive/10 border border-destructive/20 rounded-xl",
        "text-sm text-destructive"
      )}
    >
      <AlertCircle className="w-5 h-5 flex-shrink-0" />
      <div className="flex-1">
        <p className="font-medium">Failed to get response</p>
        <p className="text-xs opacity-80 mt-0.5">{error.message}</p>
      </div>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="flex-shrink-0 border-destructive/30 text-destructive hover:bg-destructive/10"
        >
          <RefreshCw className="w-3 h-3 mr-1.5" />
          Retry
        </Button>
      )}
    </motion.div>
  );
}

/**
 * Empty state component
 */
function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <Bot className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-lg font-medium mb-2">Ask Brand</h2>
      <p className="text-sm text-muted-foreground max-w-sm">
        Ask questions about your brand guidelines, voice, values, and visual
        identity. Get instant, authoritative answers.
      </p>
    </div>
  );
}

/**
 * ChatInterface - Scrollable messages container with auto-scroll
 */
export function ChatInterface({
  messages,
  isStreaming = false,
  error = null,
  onRetry,
  className,
}: ChatInterfaceProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);

  /**
   * Scroll to bottom of messages
   */
  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current && shouldAutoScrollRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, []);

  /**
   * Check if user has scrolled up (disable auto-scroll)
   */
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const isAtBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight < 50;
      shouldAutoScrollRef.current = isAtBottom;
    }
  }, []);

  // Auto-scroll on new messages or streaming updates
  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Re-enable auto-scroll when streaming starts
  useEffect(() => {
    if (isStreaming) {
      shouldAutoScrollRef.current = true;
    }
  }, [isStreaming]);

  const hasMessages = messages.length > 0;

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      className={cn(
        "flex-1 overflow-y-auto",
        "scroll-smooth",
        className
      )}
    >
      {!hasMessages ? (
        <EmptyState />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4 p-4"
        >
          {messages.map((message, index) => {
            const isLastMessage = index === messages.length - 1;
            const showStreaming =
              isStreaming && isLastMessage && message.role === "assistant";

            return (
              <MessageBubble
                key={message.id}
                message={message}
                isStreaming={showStreaming}
              />
            );
          })}

          {/* Error state */}
          <AnimatePresence>
            {error && <ErrorMessage error={error} onRetry={onRetry} />}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
