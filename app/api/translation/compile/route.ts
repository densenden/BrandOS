/**
 * Translation Layer Compilation API
 *
 * POST /api/translation/compile
 *
 * Compiles rulesets from Brand Intelligence documents.
 * Accepts optional rulesetId to compile a specific ruleset,
 * or compiles all rulesets if omitted.
 */
import { NextRequest, NextResponse } from "next/server";
import {
  mockCompiledRulesets,
  simulateCompilation,
  getCompiledRuleset,
} from "@/lib/mockCompiledRulesets";
import { mockRulesets } from "@/lib/mockData";
import type { CompileApiResponse, CompiledRulesetResponse, RulesetStatus } from "@/types";

/**
 * POST handler for ruleset compilation
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { rulesetId } = body as { rulesetId?: string };

    // If specific ruleset requested
    if (rulesetId) {
      // Check if ruleset exists
      const ruleset = mockRulesets.find((r) => r.id === rulesetId);
      if (!ruleset) {
        const errorResponse: CompileApiResponse = {
          data: null,
          error: `Ruleset not found: ${rulesetId}`,
        };
        return NextResponse.json(errorResponse, { status: 404 });
      }

      // Simulate compilation delay (500-1500ms)
      await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 1000));

      // Simulate compilation
      const compiled = simulateCompilation(rulesetId);
      if (!compiled) {
        const errorResponse: CompileApiResponse = {
          data: null,
          error: `Failed to compile ruleset: ${rulesetId}`,
        };
        return NextResponse.json(errorResponse, { status: 500 });
      }

      // Update mock ruleset status
      const rulesetIndex = mockRulesets.findIndex((r) => r.id === rulesetId);
      if (rulesetIndex !== -1) {
        mockRulesets[rulesetIndex] = {
          ...mockRulesets[rulesetIndex],
          status: "compiled" as RulesetStatus,
          lastCompiled: compiled.compiledAt,
        };
      }

      const response: CompileApiResponse = {
        data: {
          rulesetId: compiled.rulesetId,
          status: "compiled",
          compiledAt: compiled.compiledAt,
          compiledOutput: compiled.compiledOutput,
          compilationLogs: compiled.compilationLogs,
          previousOutput: compiled.previousOutput,
          versionHash: compiled.versionHash,
        },
        error: null,
      };

      return NextResponse.json(response);
    }

    // Compile all rulesets
    const results: CompiledRulesetResponse[] = [];

    for (const ruleset of mockRulesets) {
      // Simulate compilation delay
      await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));

      const compiled = simulateCompilation(ruleset.id);
      if (compiled) {
        // Update mock ruleset status
        const rulesetIndex = mockRulesets.findIndex((r) => r.id === ruleset.id);
        if (rulesetIndex !== -1) {
          mockRulesets[rulesetIndex] = {
            ...mockRulesets[rulesetIndex],
            status: "compiled" as RulesetStatus,
            lastCompiled: compiled.compiledAt,
          };
        }

        results.push({
          rulesetId: compiled.rulesetId,
          status: "compiled",
          compiledAt: compiled.compiledAt,
          compiledOutput: compiled.compiledOutput,
          compilationLogs: compiled.compilationLogs,
          previousOutput: compiled.previousOutput,
          versionHash: compiled.versionHash,
        });
      }
    }

    return NextResponse.json({
      data: results,
      error: null,
    });
  } catch (error) {
    console.error("Compilation error:", error);
    const errorResponse: CompileApiResponse = {
      data: null,
      error: error instanceof Error ? error.message : "Unknown compilation error",
    };
    return NextResponse.json(errorResponse, { status: 500 });
  }
}

/**
 * GET handler to retrieve compiled ruleset data
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rulesetId = searchParams.get("rulesetId");

  if (!rulesetId) {
    // Return all compiled rulesets
    const allCompiled = Object.values(mockCompiledRulesets).map((compiled) => ({
      rulesetId: compiled.rulesetId,
      status: mockRulesets.find((r) => r.id === compiled.rulesetId)?.status || "compiled",
      compiledAt: compiled.compiledAt,
      compiledOutput: compiled.compiledOutput,
      compilationLogs: compiled.compilationLogs,
      previousOutput: compiled.previousOutput,
      versionHash: compiled.versionHash,
    }));

    return NextResponse.json({
      data: allCompiled,
      error: null,
    });
  }

  const compiled = getCompiledRuleset(rulesetId);
  if (!compiled) {
    return NextResponse.json(
      {
        data: null,
        error: `Compiled ruleset not found: ${rulesetId}`,
      },
      { status: 404 }
    );
  }

  const ruleset = mockRulesets.find((r) => r.id === rulesetId);

  const response: CompileApiResponse = {
    data: {
      rulesetId: compiled.rulesetId,
      status: ruleset?.status || "compiled",
      compiledAt: compiled.compiledAt,
      compiledOutput: compiled.compiledOutput,
      compilationLogs: compiled.compilationLogs,
      previousOutput: compiled.previousOutput,
      versionHash: compiled.versionHash,
    },
    error: null,
  };

  return NextResponse.json(response);
}
