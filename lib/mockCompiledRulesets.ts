/**
 * Mock Compiled Rulesets for BrandOS Phase 3
 *
 * Provides mock compiled output, compilation logs, and previous versions
 * for the Translation Layer. Used before real server-side compilation is implemented.
 */

/**
 * Compilation log entry type
 */
export interface CompilationLogEntry {
  timestamp: Date;
  level: "info" | "warn" | "error";
  message: string;
}

/**
 * Compiled ruleset data
 */
export interface CompiledRulesetData {
  rulesetId: string;
  compiledOutput: string;
  compilationLogs: CompilationLogEntry[];
  previousOutput: string | null;
  versionHash: string;
  compiledAt: Date;
}

/**
 * App sync status type
 */
export type AppSyncStatus = "synced" | "stale" | "syncing" | "error";

/**
 * App sync data
 */
export interface AppSyncData {
  appId: string;
  syncStatus: AppSyncStatus;
  lastSynced: Date | null;
  dependentRulesets: string[];
}

/**
 * Compiled Tone Ruleset output
 */
const toneRulesetOutput = {
  version: "3.1.0",
  compiledAt: "2026-01-18T09:20:00Z",
  rules: {
    voiceAttributes: {
      primary: ["confident", "approachable", "expert"],
      avoid: ["condescending", "arrogant", "informal"],
    },
    toneModifiers: {
      clarity: { weight: 0.9, description: "Prioritize clarity above cleverness" },
      helpfulness: { weight: 0.85, description: "Guidance from a knowledgeable friend" },
      confidence: { weight: 0.8, description: "Authority earned through expertise" },
    },
    channelVariations: {
      socialMedia: { formality: 0.3, humor: 0.4, emoji: "sparingly" },
      documentation: { formality: 0.9, precision: 1.0, examples: true },
      marketing: { formality: 0.5, storytelling: true, benefitsFocus: true },
    },
    vocabularyRules: {
      preferred: ["transform", "enable", "empower", "clarity", "consistency"],
      prohibited: ["synergy", "leverage", "utilize", "revolutionary", "disruptive"],
    },
  },
  sourceHashes: {
    "Tone.md": "a7b3c9d2e1f4",
    "Values.md": "b8c4d0e2f3a5",
  },
};

/**
 * Compiled Visual Ruleset output
 */
const visualRulesetOutput = {
  version: "2.0.0",
  compiledAt: "2026-01-12T16:25:00Z",
  rules: {
    colorPalette: {
      primary: { hex: "#6B3E52", name: "Studio Sen Mauve" },
      secondary: { hex: "#0F0520", name: "Deep Indigo" },
      accent: { hex: "#F97316", name: "Vibrant Orange" },
    },
    darkModeAdaptations: {
      primary: "#C490A8",
      secondary: "#5A4C7A",
      accent: "#F78B7E",
    },
    typography: {
      headlineFont: "Inter",
      headlineWeight: "300-500",
      bodyFont: "Inter",
      bodyWeight: "300-400",
      codeFont: "Fira Code",
    },
    spacing: {
      base: 4,
      scale: ["xs:4px", "sm:8px", "md:16px", "lg:24px", "xl:32px"],
    },
    glassEffects: {
      background: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(16px) saturate(180%)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
    },
  },
  sourceHashes: {
    "VisualCodes.md": "c9d5e1f2a3b6",
  },
};

/**
 * Compiled Prompt Library output (stale)
 */
const promptLibraryOutput = {
  version: "1.7.0",
  compiledAt: "2025-12-28T15:00:00Z",
  prompts: {
    askBrand: {
      systemPrompt: "You are a brand expert for Studio Sen...",
      contextWindow: 4096,
      temperature: 0.7,
    },
    contentGeneration: {
      systemPrompt: "Generate content following Studio Sen brand guidelines...",
      toneParameters: { clarity: 0.9, helpfulness: 0.85 },
    },
    complianceCheck: {
      systemPrompt: "Analyze content for brand compliance...",
      checkCategories: ["tone", "vocabulary", "messaging"],
    },
  },
  sourceHashes: {
    "Tone.md": "a7b3c9d2e1f4",
    "Values.md": "b8c4d0e2f3a5",
    "Narrative.md": "d0e6f2a4b7c8",
  },
  status: "stale",
  staleReason: "Tone.md updated since last compilation",
};

/**
 * Template Tokens output (error state)
 */
const templateTokensOutput = {
  version: null,
  compiledAt: null,
  error: {
    code: "PARSE_ERROR",
    message: "Failed to parse VisualCodes.md section 'Logo Usage'",
    line: 127,
  },
  partialRules: {
    colorTokens: {
      "{{brand.primary}}": "#6B3E52",
      "{{brand.secondary}}": "#0F0520",
      "{{brand.accent}}": "#F97316",
    },
  },
};

/**
 * Previous Tone Ruleset output (for diff comparison)
 */
const previousToneRulesetOutput = {
  version: "3.0.0",
  compiledAt: "2024-11-05T16:00:00Z",
  rules: {
    voiceAttributes: {
      primary: ["professional", "friendly", "expert"],
      avoid: ["condescending", "arrogant"],
    },
    toneModifiers: {
      clarity: { weight: 0.85, description: "Be clear and direct" },
      helpfulness: { weight: 0.8, description: "Be helpful and supportive" },
    },
    channelVariations: {
      socialMedia: { formality: 0.4, humor: 0.3 },
      documentation: { formality: 0.9, precision: 0.95 },
    },
  },
};

/**
 * Mock compiled rulesets data store
 */
export const mockCompiledRulesets: Record<string, CompiledRulesetData> = {
  "tone-ruleset": {
    rulesetId: "tone-ruleset",
    compiledOutput: JSON.stringify(toneRulesetOutput, null, 2),
    compilationLogs: [
      { timestamp: new Date("2026-01-18T09:20:00Z"), level: "info", message: "Starting compilation of Tone Ruleset" },
      { timestamp: new Date("2026-01-18T09:20:01Z"), level: "info", message: "Parsing Tone.md (v3.1.0)" },
      { timestamp: new Date("2026-01-18T09:20:02Z"), level: "info", message: "Parsing Values.md (v2.3.0)" },
      { timestamp: new Date("2026-01-18T09:20:03Z"), level: "info", message: "Extracting voice attributes" },
      { timestamp: new Date("2026-01-18T09:20:04Z"), level: "info", message: "Building vocabulary rules" },
      { timestamp: new Date("2026-01-18T09:20:05Z"), level: "info", message: "Generating channel variations" },
      { timestamp: new Date("2026-01-18T09:20:06Z"), level: "info", message: "Compilation complete. Generated 4 rule categories." },
    ],
    previousOutput: JSON.stringify(previousToneRulesetOutput, null, 2),
    versionHash: "tone-v3.1.0-a7b3c9",
    compiledAt: new Date("2026-01-18T09:20:00Z"),
  },
  "visual-ruleset": {
    rulesetId: "visual-ruleset",
    compiledOutput: JSON.stringify(visualRulesetOutput, null, 2),
    compilationLogs: [
      { timestamp: new Date("2026-01-12T16:25:00Z"), level: "info", message: "Starting compilation of Visual Ruleset" },
      { timestamp: new Date("2026-01-12T16:25:01Z"), level: "info", message: "Parsing VisualCodes.md (v2.0.0)" },
      { timestamp: new Date("2026-01-12T16:25:02Z"), level: "info", message: "Extracting color palette" },
      { timestamp: new Date("2026-01-12T16:25:03Z"), level: "info", message: "Processing dark mode adaptations" },
      { timestamp: new Date("2026-01-12T16:25:04Z"), level: "info", message: "Building typography rules" },
      { timestamp: new Date("2026-01-12T16:25:05Z"), level: "info", message: "Generating glass effect tokens" },
      { timestamp: new Date("2026-01-12T16:25:06Z"), level: "info", message: "Compilation complete. Generated 5 rule categories." },
    ],
    previousOutput: null,
    versionHash: "visual-v2.0.0-c9d5e1",
    compiledAt: new Date("2026-01-12T16:25:00Z"),
  },
  "prompt-library": {
    rulesetId: "prompt-library",
    compiledOutput: JSON.stringify(promptLibraryOutput, null, 2),
    compilationLogs: [
      { timestamp: new Date("2025-12-28T15:00:00Z"), level: "info", message: "Starting compilation of Prompt Library" },
      { timestamp: new Date("2025-12-28T15:00:01Z"), level: "info", message: "Parsing Tone.md (v3.0.0)" },
      { timestamp: new Date("2025-12-28T15:00:02Z"), level: "info", message: "Parsing Values.md (v2.2.0)" },
      { timestamp: new Date("2025-12-28T15:00:03Z"), level: "info", message: "Parsing Narrative.md (v1.7.0)" },
      { timestamp: new Date("2025-12-28T15:00:04Z"), level: "warn", message: "Tone.md has been updated since last sync - ruleset may be stale" },
      { timestamp: new Date("2025-12-28T15:00:05Z"), level: "info", message: "Generating system prompts" },
      { timestamp: new Date("2025-12-28T15:00:06Z"), level: "info", message: "Compilation complete with warnings. 1 source document needs recompilation." },
    ],
    previousOutput: null,
    versionHash: "prompt-v1.7.0-d0e6f2",
    compiledAt: new Date("2025-12-28T15:00:00Z"),
  },
  "template-tokens": {
    rulesetId: "template-tokens",
    compiledOutput: JSON.stringify(templateTokensOutput, null, 2),
    compilationLogs: [
      { timestamp: new Date("2025-12-20T14:00:00Z"), level: "info", message: "Starting compilation of Template Tokens" },
      { timestamp: new Date("2025-12-20T14:00:01Z"), level: "info", message: "Parsing VisualCodes.md" },
      { timestamp: new Date("2025-12-20T14:00:02Z"), level: "info", message: "Parsing Tone.md" },
      { timestamp: new Date("2025-12-20T14:00:03Z"), level: "info", message: "Extracting color tokens" },
      { timestamp: new Date("2025-12-20T14:00:04Z"), level: "error", message: "Parse error in VisualCodes.md at line 127: Invalid section format in 'Logo Usage'" },
      { timestamp: new Date("2025-12-20T14:00:05Z"), level: "error", message: "Compilation failed. Partial output available." },
    ],
    previousOutput: null,
    versionHash: "template-error",
    compiledAt: new Date("2025-12-20T14:00:00Z"),
  },
};

/**
 * Mock app sync status data
 */
export const mockAppSyncData: Record<string, AppSyncData> = {
  "ask-brand": {
    appId: "ask-brand",
    syncStatus: "synced",
    lastSynced: new Date("2026-01-18T09:25:00Z"),
    dependentRulesets: ["tone-ruleset", "prompt-library"],
  },
  "brand-writing": {
    appId: "brand-writing",
    syncStatus: "stale",
    lastSynced: new Date("2026-01-08T14:00:00Z"),
    dependentRulesets: ["tone-ruleset"],
  },
  "template-studio": {
    appId: "template-studio",
    syncStatus: "error",
    lastSynced: null,
    dependentRulesets: ["visual-ruleset", "template-tokens"],
  },
};

/**
 * Get compiled ruleset data by ID
 */
export function getCompiledRuleset(rulesetId: string): CompiledRulesetData | undefined {
  return mockCompiledRulesets[rulesetId];
}

/**
 * Get app sync data by ID
 */
export function getAppSyncData(appId: string): AppSyncData | undefined {
  return mockAppSyncData[appId];
}

/**
 * Get all apps that need sync (stale status)
 */
export function getStaleApps(): AppSyncData[] {
  return Object.values(mockAppSyncData).filter((app) => app.syncStatus === "stale");
}

/**
 * Calculate if an app needs sync based on ruleset compilation times
 */
export function calculateAppSyncStatus(appId: string): AppSyncStatus {
  const syncData = mockAppSyncData[appId];
  if (!syncData) return "error";

  // Check if any dependent ruleset was compiled after app's last sync
  for (const rulesetId of syncData.dependentRulesets) {
    const ruleset = mockCompiledRulesets[rulesetId];
    if (!ruleset) continue;

    if (!syncData.lastSynced) return "stale";

    if (ruleset.compiledAt > syncData.lastSynced) {
      return "stale";
    }
  }

  return "synced";
}

/**
 * Simulate compilation of a ruleset
 * Returns updated compiled data with new timestamp
 */
export function simulateCompilation(rulesetId: string): CompiledRulesetData | null {
  const existing = mockCompiledRulesets[rulesetId];
  if (!existing) return null;

  const now = new Date();

  // Create new compilation logs
  const newLogs: CompilationLogEntry[] = [
    { timestamp: now, level: "info", message: `Starting recompilation of ${rulesetId}` },
    { timestamp: new Date(now.getTime() + 1000), level: "info", message: "Parsing source documents" },
    { timestamp: new Date(now.getTime() + 2000), level: "info", message: "Generating ruleset output" },
    { timestamp: new Date(now.getTime() + 3000), level: "info", message: "Compilation complete" },
  ];

  // Update the mock data
  const updated: CompiledRulesetData = {
    ...existing,
    previousOutput: existing.compiledOutput,
    compiledAt: now,
    compilationLogs: newLogs,
    versionHash: `${rulesetId}-${now.getTime()}`,
  };

  mockCompiledRulesets[rulesetId] = updated;
  return updated;
}
