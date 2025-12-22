"use client";

/**
 * useBrandChat Hook
 *
 * Manages chat state for the Ask Brand chatbot.
 * Handles message state, streaming responses, and error handling.
 */
import { useState, useCallback, useRef } from "react";
import type { BrandContext, ChatMessage } from "@/lib/ai/anthropic";

/**
 * Chat message with unique ID for React keys
 */
export interface ChatMessageWithId extends ChatMessage {
  id: string;
}

/**
 * Chat state interface
 */
interface UseBrandChatState {
  /** All messages in the conversation */
  messages: ChatMessageWithId[];
  /** Whether a response is currently streaming */
  isStreaming: boolean;
  /** Error from the last request */
  error: Error | null;
  /** Send a new message */
  sendMessage: (content: string) => Promise<void>;
  /** Clear the conversation */
  clearMessages: () => void;
  /** Retry the last failed message */
  retry: () => Promise<void>;
}

/**
 * Generate unique ID for messages
 */
function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * useBrandChat hook
 *
 * @param brandContext - Brand context for AI responses
 */
export function useBrandChat(brandContext: BrandContext): UseBrandChatState {
  const [messages, setMessages] = useState<ChatMessageWithId[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const lastUserMessageRef = useRef<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  /**
   * Send a message and stream the response
   */
  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isStreaming) return;

      // Store for retry
      lastUserMessageRef.current = content;
      setError(null);

      // Add user message
      const userMessage: ChatMessageWithId = {
        id: generateMessageId(),
        role: "user",
        content: content.trim(),
      };

      setMessages((prev) => [...prev, userMessage]);

      // Create assistant message placeholder
      const assistantMessageId = generateMessageId();
      const assistantMessage: ChatMessageWithId = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsStreaming(true);

      // Abort any existing request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        // Build messages for API (without IDs)
        const apiMessages: ChatMessage[] = [
          ...messages.map((m) => ({ role: m.role, content: m.content })),
          { role: userMessage.role, content: userMessage.content },
        ];

        const response = await fetch("/api/ai/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: apiMessages,
            brandContext,
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        if (!response.body) {
          throw new Error("No response body");
        }

        // Stream the response
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });

          // Update assistant message with new chunk
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMessageId
                ? { ...m, content: m.content + chunk }
                : m
            )
          );
        }
      } catch (err) {
        // Don't set error for abort
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        const error = err instanceof Error ? err : new Error("Failed to get response");
        setError(error);

        // Remove empty assistant message on error
        setMessages((prev) =>
          prev.filter(
            (m) => m.id !== assistantMessageId || m.content.length > 0
          )
        );
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [messages, brandContext, isStreaming]
  );

  /**
   * Clear all messages
   */
  const clearMessages = useCallback(() => {
    // Abort any in-progress request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setMessages([]);
    setError(null);
    setIsStreaming(false);
    lastUserMessageRef.current = null;
  }, []);

  /**
   * Retry the last failed message
   */
  const retry = useCallback(async () => {
    if (!lastUserMessageRef.current || isStreaming) return;

    // Remove the last user message and any empty assistant message
    setMessages((prev) => {
      const filtered = [...prev];
      // Remove last message if it's empty assistant
      if (
        filtered.length > 0 &&
        filtered[filtered.length - 1].role === "assistant" &&
        filtered[filtered.length - 1].content === ""
      ) {
        filtered.pop();
      }
      // Remove last user message
      if (filtered.length > 0 && filtered[filtered.length - 1].role === "user") {
        filtered.pop();
      }
      return filtered;
    });

    // Resend the last message
    await sendMessage(lastUserMessageRef.current);
  }, [sendMessage, isStreaming]);

  return {
    messages,
    isStreaming,
    error,
    sendMessage,
    clearMessages,
    retry,
  };
}
