"use client";

/**
 * Ask Brand Chat App Page
 *
 * Full-height chat interface for querying brand guidelines.
 * Features:
 * - Streaming AI responses
 * - Suggested questions panel
 * - Glass styling for message bubbles
 * - Auto-scroll on new messages
 */
import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Trash2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  ChatInterface,
  ChatInput,
  SuggestedQuestions,
} from "@/components/apps/ask-brand";
import { SyncStatusBadge } from "@/components/apps/SyncStatusBadge";
import { BrandContextProvider, useBrandContext } from "@/contexts/BrandContext";
import { useBrandChat } from "@/hooks/useBrandChat";
import { fadeVariants, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * AskBrandContent - Main chat content (requires BrandContext)
 */
function AskBrandContent() {
  const { brandContext, isLoading: isContextLoading } = useBrandContext();
  const {
    messages,
    isStreaming,
    error,
    sendMessage,
    clearMessages,
    retry,
  } = useBrandChat(brandContext);

  const [inputValue, setInputValue] = useState("");

  /**
   * Handle sending a message
   */
  const handleSend = useCallback(async () => {
    if (!inputValue.trim() || isStreaming) return;

    const message = inputValue;
    setInputValue("");
    await sendMessage(message);
  }, [inputValue, isStreaming, sendMessage]);

  /**
   * Handle selecting a suggested question
   */
  const handleSelectQuestion = useCallback((question: string) => {
    setInputValue(question);
  }, []);

  /**
   * Handle clearing the conversation
   */
  const handleClear = useCallback(() => {
    clearMessages();
    setInputValue("");
  }, [clearMessages]);

  if (isContextLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" />
          <p className="text-sm text-muted-foreground">Loading brand context...</p>
        </div>
      </div>
    );
  }

  const hasMessages = messages.length > 0;

  return (
    <>
      {/* Chat messages */}
      <ChatInterface
        messages={messages}
        isStreaming={isStreaming}
        error={error}
        onRetry={retry}
        className="flex-1"
      />

      {/* Bottom area: suggestions and input */}
      <div className="flex-shrink-0 p-4 space-y-3 border-t border-border/50 bg-background/50 backdrop-blur-sm">
        {/* Suggested questions (show when no messages) */}
        {!hasMessages && (
          <SuggestedQuestions
            onSelectQuestion={handleSelectQuestion}
            disabled={isStreaming}
          />
        )}

        {/* Input area */}
        <div className="flex items-end gap-2">
          <ChatInput
            value={inputValue}
            onChange={setInputValue}
            onSend={handleSend}
            disabled={isStreaming}
            isLoading={isStreaming}
            className="flex-1"
          />

          {/* Clear button (show when has messages) */}
          {hasMessages && !isStreaming && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleClear}
              className="flex-shrink-0 text-muted-foreground hover:text-destructive"
              aria-label="Clear conversation"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Keyboard shortcut hint */}
        <p className="text-[10px] text-muted-foreground/60 text-center">
          Press{" "}
          <kbd className="px-1 py-0.5 rounded bg-muted text-muted-foreground">
            Cmd
          </kbd>{" "}
          +{" "}
          <kbd className="px-1 py-0.5 rounded bg-muted text-muted-foreground">
            Enter
          </kbd>{" "}
          to send
        </p>
      </div>
    </>
  );
}

/**
 * AskBrandPage - Main page component
 */
export default function AskBrandPage() {
  return (
    <BrandContextProvider>
      <motion.main
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="min-h-screen flex flex-col"
      >
        {/* Header */}
        <header
          className={cn(
            "flex-shrink-0 flex items-center justify-between",
            "px-4 py-3 border-b border-border/50",
            "bg-background/80 backdrop-blur-sm",
            "sticky top-0 z-10"
          )}
        >
          {/* Back button and title */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon-sm" asChild>
              <Link href="/apps" aria-label="Back to Apps">
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8",
                  "rounded-[22.37%]",
                  "bg-primary/10",
                  "flex items-center justify-center"
                )}
              >
                <MessageSquare className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
              <h1 className="text-lg font-medium">Ask Brand</h1>
            </div>
          </div>

          {/* Sync indicator */}
          <SyncStatusBadge />
        </header>

        {/* Chat content */}
        <AskBrandContent />
      </motion.main>
    </BrandContextProvider>
  );
}
