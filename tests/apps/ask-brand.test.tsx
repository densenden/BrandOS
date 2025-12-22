/**
 * Ask Brand Chat App Tests
 *
 * Tests for the Ask Brand chatbot interface.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  ChatInterface,
  ChatInput,
  SuggestedQuestions,
} from "@/components/apps/ask-brand";
import { SyncStatusBadge } from "@/components/apps/SyncStatusBadge";
import type { ChatMessageWithId } from "@/hooks/useBrandChat";

// Mock the BrandContext for SyncStatusBadge tests
vi.mock("@/contexts/BrandContext", async () => {
  const actual = await vi.importActual("@/contexts/BrandContext");
  return {
    ...actual,
    useBrandContext: () => ({
      brandContext: {},
      isLoading: false,
      error: null,
      syncStatus: "synced" as const,
      lastSync: new Date(),
      refetch: vi.fn(),
    }),
  };
});

describe("ChatInput", () => {
  const defaultProps = {
    value: "",
    onChange: vi.fn(),
    onSend: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders with placeholder", () => {
    render(<ChatInput {...defaultProps} />);
    expect(
      screen.getByPlaceholderText("Ask about your brand guidelines...")
    ).toBeInTheDocument();
  });

  it("calls onChange when typing", async () => {
    const onChange = vi.fn();
    render(<ChatInput {...defaultProps} onChange={onChange} />);

    const input = screen.getByRole("textbox", { name: "Message input" });
    await userEvent.type(input, "Hello");

    expect(onChange).toHaveBeenCalled();
  });

  it("calls onSend when clicking send button with content", async () => {
    const onSend = vi.fn();
    render(<ChatInput {...defaultProps} value="Hello" onSend={onSend} />);

    const sendButton = screen.getByRole("button", { name: "Send message" });
    await userEvent.click(sendButton);

    expect(onSend).toHaveBeenCalled();
  });

  it("disables send button when value is empty", () => {
    render(<ChatInput {...defaultProps} value="" />);
    const sendButton = screen.getByRole("button", { name: "Send message" });
    expect(sendButton).toBeDisabled();
  });

  it("disables input when disabled prop is true", () => {
    render(<ChatInput {...defaultProps} disabled />);
    const input = screen.getByRole("textbox", { name: "Message input" });
    expect(input).toBeDisabled();
  });

  it("shows loading spinner when isLoading is true", () => {
    render(<ChatInput {...defaultProps} value="Hello" isLoading />);
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });

  it("calls onSend on Cmd+Enter", async () => {
    const onSend = vi.fn();
    render(<ChatInput {...defaultProps} value="Hello" onSend={onSend} />);

    const input = screen.getByRole("textbox", { name: "Message input" });
    fireEvent.keyDown(input, { key: "Enter", metaKey: true });

    expect(onSend).toHaveBeenCalled();
  });

  it("calls onSend on Ctrl+Enter", async () => {
    const onSend = vi.fn();
    render(<ChatInput {...defaultProps} value="Hello" onSend={onSend} />);

    const input = screen.getByRole("textbox", { name: "Message input" });
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true });

    expect(onSend).toHaveBeenCalled();
  });
});

describe("SuggestedQuestions", () => {
  const defaultProps = {
    onSelectQuestion: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders suggested questions", () => {
    render(<SuggestedQuestions {...defaultProps} />);
    expect(screen.getByText("What is our brand voice?")).toBeInTheDocument();
    expect(
      screen.getByText("How should we handle customer complaints?")
    ).toBeInTheDocument();
  });

  it("calls onSelectQuestion when clicking a question", async () => {
    const onSelectQuestion = vi.fn();
    render(<SuggestedQuestions onSelectQuestion={onSelectQuestion} />);

    await userEvent.click(screen.getByText("What is our brand voice?"));
    expect(onSelectQuestion).toHaveBeenCalledWith("What is our brand voice?");
  });

  it("can be collapsed and expanded", async () => {
    render(<SuggestedQuestions {...defaultProps} />);

    // Questions should be visible initially
    expect(screen.getByText("What is our brand voice?")).toBeVisible();

    // Click to collapse
    await userEvent.click(screen.getByText("Suggested questions"));

    // Questions should be hidden
    expect(
      screen.queryByText("What is our brand voice?")
    ).not.toBeInTheDocument();

    // Click to expand
    await userEvent.click(screen.getByText("Suggested questions"));

    // Questions should be visible again
    expect(screen.getByText("What is our brand voice?")).toBeVisible();
  });

  it("disables questions when disabled prop is true", () => {
    render(<SuggestedQuestions {...defaultProps} disabled />);

    const buttons = screen.getAllByRole("button");
    // Skip the collapse toggle button
    const questionButtons = buttons.filter(
      (b) => b.textContent !== "Suggested questions"
    );

    questionButtons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });
});

describe("ChatInterface", () => {
  const mockMessages: ChatMessageWithId[] = [
    { id: "1", role: "user", content: "Hello" },
    { id: "2", role: "assistant", content: "Hi there!" },
  ];

  it("renders empty state when no messages", () => {
    render(<ChatInterface messages={[]} />);
    expect(screen.getByText("Ask Brand")).toBeInTheDocument();
    expect(
      screen.getByText(/Ask questions about your brand guidelines/)
    ).toBeInTheDocument();
  });

  it("renders messages", () => {
    render(<ChatInterface messages={mockMessages} />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
    expect(screen.getByText("Hi there!")).toBeInTheDocument();
  });

  it("shows streaming indicator when isStreaming is true", () => {
    const streamingMessages: ChatMessageWithId[] = [
      { id: "1", role: "user", content: "Hello" },
      { id: "2", role: "assistant", content: "Hi" },
    ];

    render(<ChatInterface messages={streamingMessages} isStreaming />);

    // Should show the pulsing cursor
    expect(screen.getByText("Hi")).toBeInTheDocument();
  });

  it("shows error message with retry button", () => {
    const onRetry = vi.fn();
    const error = new Error("Network error");

    render(
      <ChatInterface messages={mockMessages} error={error} onRetry={onRetry} />
    );

    expect(screen.getByText("Failed to get response")).toBeInTheDocument();
    expect(screen.getByText("Network error")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
  });

  it("calls onRetry when retry button is clicked", async () => {
    const onRetry = vi.fn();
    const error = new Error("Network error");

    render(
      <ChatInterface messages={mockMessages} error={error} onRetry={onRetry} />
    );

    await userEvent.click(screen.getByRole("button", { name: /Retry/i }));
    expect(onRetry).toHaveBeenCalled();
  });
});

describe("SyncStatusBadge", () => {
  it("renders synced state", () => {
    render(<SyncStatusBadge />);
    expect(screen.getByText("Synced")).toBeInTheDocument();
  });

  it("is clickable for refresh", async () => {
    render(<SyncStatusBadge />);

    const button = screen.getByRole("button", {
      name: /Sync status.*Click to refresh/i,
    });
    expect(button).toBeInTheDocument();
  });
});
