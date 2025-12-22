/**
 * Anthropic AI Service
 *
 * Provides Claude AI integration for BrandOS applications:
 * - Ask Brand: Brand-aware Q&A
 * - Brand-Safe Writing: AI-assisted content generation
 * - Template Studio: Template generation and suggestions
 */

import Anthropic from "@anthropic-ai/sdk";

// Initialize Anthropic client (uses ANTHROPIC_API_KEY env var)
const anthropic = new Anthropic();

/**
 * Model configuration
 */
export const MODELS = {
  /** Claude Opus 4 - Most capable, for complex reasoning */
  OPUS: "claude-opus-4-20250514",
  /** Claude Sonnet 4 - Balanced performance/speed */
  SONNET: "claude-sonnet-4-20250514",
  /** Claude Haiku 3.5 - Fast responses */
  HAIKU: "claude-3-5-haiku-20241022",
} as const;

export type ModelId = (typeof MODELS)[keyof typeof MODELS];

/**
 * Brand context for AI responses
 */
export interface BrandContext {
  values?: string;
  tone?: string;
  narrative?: string;
  visualCodes?: string;
  governance?: string;
}

/**
 * Chat message format
 */
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Generate a brand-aware AI response
 * @param messages - Conversation history
 * @param brandContext - Brand intelligence documents
 * @param model - Which Claude model to use
 */
export async function generateBrandResponse(
  messages: ChatMessage[],
  brandContext: BrandContext,
  model: ModelId = MODELS.SONNET
): Promise<string> {
  const systemPrompt = buildBrandSystemPrompt(brandContext);

  const response = await anthropic.messages.create({
    model,
    max_tokens: 2048,
    system: systemPrompt,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock?.type === "text" ? textBlock.text : "";
}

/**
 * Generate brand-safe writing suggestions
 * @param content - Content to improve
 * @param brandContext - Brand intelligence documents
 * @param instructions - Specific instructions for the AI
 */
export async function generateBrandSafeContent(
  content: string,
  brandContext: BrandContext,
  instructions?: string
): Promise<string> {
  const systemPrompt = `${buildBrandSystemPrompt(brandContext)}

You are a brand-safe writing assistant. Your task is to help improve or generate content that aligns perfectly with the brand guidelines above.

When given content to improve:
1. Maintain the core message and intent
2. Apply the brand's tone and voice consistently
3. Ensure visual code terminology is used correctly
4. Follow governance guidelines for any sensitive topics
5. Provide clear, actionable suggestions

${instructions ? `Additional Instructions: ${instructions}` : ""}`;

  const response = await anthropic.messages.create({
    model: MODELS.SONNET,
    max_tokens: 4096,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: `Please review and improve the following content to align with our brand guidelines:\n\n${content}`,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock?.type === "text" ? textBlock.text : "";
}

/**
 * Generate template suggestions based on brand context
 * @param templateType - Type of template to generate
 * @param context - Additional context for template generation
 * @param brandContext - Brand intelligence documents
 */
export async function generateTemplateSuggestion(
  templateType: string,
  context: string,
  brandContext: BrandContext
): Promise<string> {
  const systemPrompt = `${buildBrandSystemPrompt(brandContext)}

You are a template generation assistant. Create templates that:
1. Embody the brand's values and tone
2. Follow visual code guidelines for structure and formatting
3. Are practical and easy to customize
4. Include placeholder text that demonstrates brand voice`;

  const response = await anthropic.messages.create({
    model: MODELS.SONNET,
    max_tokens: 4096,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: `Generate a ${templateType} template with the following context:\n\n${context}`,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock?.type === "text" ? textBlock.text : "";
}

/**
 * Stream a brand-aware AI response
 * @param messages - Conversation history
 * @param brandContext - Brand intelligence documents
 * @param onChunk - Callback for each text chunk
 * @param model - Which Claude model to use
 */
export async function streamBrandResponse(
  messages: ChatMessage[],
  brandContext: BrandContext,
  onChunk: (chunk: string) => void,
  model: ModelId = MODELS.SONNET
): Promise<void> {
  const systemPrompt = buildBrandSystemPrompt(brandContext);

  const stream = anthropic.messages.stream({
    model,
    max_tokens: 2048,
    system: systemPrompt,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta.type === "text_delta"
    ) {
      onChunk(event.delta.text);
    }
  }
}

/**
 * Build the brand system prompt from context
 */
function buildBrandSystemPrompt(context: BrandContext): string {
  const sections: string[] = [
    "You are an AI assistant for Studio Sen's Brand OS platform. Your responses must always align with the brand's guidelines and values.",
    "",
    "# Brand Intelligence Context",
  ];

  if (context.values) {
    sections.push("## Brand Values", context.values, "");
  }

  if (context.tone) {
    sections.push("## Tone of Voice", context.tone, "");
  }

  if (context.narrative) {
    sections.push("## Brand Narrative", context.narrative, "");
  }

  if (context.visualCodes) {
    sections.push("## Visual Codes", context.visualCodes, "");
  }

  if (context.governance) {
    sections.push("## Governance Guidelines", context.governance, "");
  }

  sections.push(
    "",
    "# Response Guidelines",
    "- Always embody the brand values in your responses",
    "- Use the specified tone of voice consistently",
    "- Reference brand narrative when appropriate",
    "- Follow governance guidelines strictly",
    "- If unsure about brand alignment, err on the side of caution"
  );

  return sections.join("\n");
}

/**
 * Quick validation check for brand alignment
 * @param content - Content to check
 * @param brandContext - Brand intelligence documents
 * @returns Alignment score and suggestions
 */
export async function checkBrandAlignment(
  content: string,
  brandContext: BrandContext
): Promise<{ score: number; suggestions: string[] }> {
  const systemPrompt = `${buildBrandSystemPrompt(brandContext)}

You are a brand alignment checker. Analyze content for brand consistency and provide:
1. A score from 0-100 indicating alignment
2. Specific suggestions for improvement

Respond in JSON format:
{
  "score": <number>,
  "suggestions": [<string>, ...]
}`;

  const response = await anthropic.messages.create({
    model: MODELS.HAIKU,
    max_tokens: 1024,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: `Check brand alignment for:\n\n${content}`,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  const text = textBlock?.type === "text" ? textBlock.text : '{"score": 0, "suggestions": []}';

  try {
    return JSON.parse(text);
  } catch {
    return { score: 0, suggestions: ["Unable to parse alignment check"] };
  }
}
