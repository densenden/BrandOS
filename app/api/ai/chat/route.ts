/**
 * AI Chat API Route
 *
 * Provides streaming responses for Ask Brand chatbot
 */

import { NextRequest, NextResponse } from "next/server";
import {
  streamBrandResponse,
  type BrandContext,
  type ChatMessage,
  MODELS,
  type ModelId,
} from "@/lib/ai/anthropic";

export const runtime = "nodejs";

interface ChatRequestBody {
  messages: ChatMessage[];
  brandContext: BrandContext;
  model?: ModelId;
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequestBody = await request.json();
    const { messages, brandContext, model = MODELS.SONNET } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    // Create a readable stream for streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          await streamBrandResponse(
            messages,
            brandContext,
            (chunk) => {
              controller.enqueue(encoder.encode(chunk));
            },
            model
          );
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("AI Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process chat request" },
      { status: 500 }
    );
  }
}
