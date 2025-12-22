/**
 * Drift Detection API Route
 *
 * POST endpoint to run drift checks against Brand Intelligence.
 * For MVP, returns mock data with simulated processing delay.
 * Structured for future AI integration.
 */

import { NextRequest, NextResponse } from "next/server";
import type { DriftSignal } from "@/types";

export const runtime = "nodejs";

interface DriftCheckRequest {
  contentToCheck?: string;
  scope: "all" | "app-outputs";
}

interface DriftCheckResponse {
  data: {
    signals: DriftSignal[];
    lastCheck: string;
    checksPerformed: number;
  } | null;
  error: string | null;
}

/**
 * Possible drift signals for mock generation
 */
const possibleDrifts: Omit<DriftSignal, "id" | "timestamp">[] = [
  {
    source: "Ask Brand",
    severity: "low",
    message: "Response contained informal language not specified in tone guidelines",
    affectedGuideline: "Tone.md",
  },
  {
    source: "Brand Writing",
    severity: "medium",
    message: "Content uses deprecated brand terminology",
    affectedGuideline: "Values.md",
  },
  {
    source: "Template Studio",
    severity: "low",
    message: "Generated template missing accessibility alt text",
    affectedGuideline: "Governance.md",
  },
  {
    source: "Ask Brand",
    severity: "high",
    message: "Response contradicts core brand value statement",
    affectedGuideline: "Values.md",
  },
  {
    source: "Brand Writing",
    severity: "medium",
    message: "Copy uses color reference outside approved palette",
    affectedGuideline: "VisualCodes.md",
  },
  {
    source: "Template Studio",
    severity: "high",
    message: "Press release template missing legal disclaimer",
    affectedGuideline: "Governance.md",
  },
  {
    source: "Ask Brand",
    severity: "low",
    message: "Response used hedging language from words-to-avoid list",
    affectedGuideline: "Tone.md",
  },
  {
    source: "Brand Writing",
    severity: "medium",
    message: "Content tone inconsistent with channel guidelines",
    affectedGuideline: "Tone.md",
  },
];

/**
 * Generate random drift signals based on scope
 */
function generateDriftSignals(scope: "all" | "app-outputs"): DriftSignal[] {
  const now = new Date();

  // Filter by scope if needed
  let candidates = possibleDrifts;
  if (scope === "app-outputs") {
    candidates = possibleDrifts.filter(d =>
      ["Ask Brand", "Brand Writing", "Template Studio"].includes(d.source)
    );
  }

  // Random number of drifts (0-3 for realistic distribution)
  const numDrifts = Math.floor(Math.random() * 4);

  if (numDrifts === 0) {
    return [];
  }

  // Shuffle and select
  const shuffled = [...candidates].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(numDrifts, shuffled.length));

  return selected.map((drift, index) => ({
    id: `drift-${now.getTime()}-${index}`,
    ...drift,
    // Stagger timestamps within last hour for realism
    timestamp: new Date(now.getTime() - Math.random() * 60 * 60 * 1000),
  }));
}

/**
 * Simulate processing delay (2-3 seconds)
 */
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function POST(request: NextRequest) {
  try {
    const body: DriftCheckRequest = await request.json();
    const { scope = "all" } = body;

    // Validate scope
    if (scope !== "all" && scope !== "app-outputs") {
      return NextResponse.json(
        {
          data: null,
          error: "Invalid scope. Must be 'all' or 'app-outputs'",
        },
        { status: 400 }
      );
    }

    // Simulate processing time (2-3 seconds)
    const processingTime = 2000 + Math.random() * 1000;
    await delay(processingTime);

    // Generate drift signals
    const signals = generateDriftSignals(scope);
    const now = new Date();

    // Determine number of checks performed based on scope
    const checksPerformed = scope === "all" ? 47 : 23;

    const response: DriftCheckResponse = {
      data: {
        signals,
        lastCheck: now.toISOString(),
        checksPerformed,
      },
      error: null,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Drift check API error:", error);
    return NextResponse.json(
      {
        data: null,
        error: "Failed to run drift check",
      },
      { status: 500 }
    );
  }
}
