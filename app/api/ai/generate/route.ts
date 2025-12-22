/**
 * AI Generate API Route
 *
 * Provides non-streaming generation for Brand-Safe Writing and Templates
 */

import { NextRequest, NextResponse } from "next/server";
import {
  generateBrandSafeContent,
  generateTemplateSuggestion,
  checkBrandAlignment,
  type BrandContext,
} from "@/lib/ai/anthropic";

export const runtime = "nodejs";

type GenerationType = "brand-safe" | "template" | "alignment";

interface GenerateRequestBody {
  type: GenerationType;
  content: string;
  brandContext: BrandContext;
  instructions?: string;
  templateType?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequestBody = await request.json();
    const { type, content, brandContext, instructions, templateType } = body;

    if (!content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    let result: unknown;

    switch (type) {
      case "brand-safe":
        result = await generateBrandSafeContent(
          content,
          brandContext,
          instructions
        );
        return NextResponse.json({ content: result });

      case "template":
        if (!templateType) {
          return NextResponse.json(
            { error: "Template type is required" },
            { status: 400 }
          );
        }
        result = await generateTemplateSuggestion(
          templateType,
          content,
          brandContext
        );
        return NextResponse.json({ content: result });

      case "alignment":
        result = await checkBrandAlignment(content, brandContext);
        return NextResponse.json(result);

      default:
        return NextResponse.json(
          { error: "Invalid generation type" },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error("AI Generate API error:", error);
    return NextResponse.json(
      { error: "Failed to process generation request" },
      { status: 500 }
    );
  }
}
