/**
 * Mock Analytics Data for Insights Dashboard
 *
 * Provides seed data for drift signals, usage analytics,
 * question metrics, and template adoption tracking.
 * Data is stored in localStorage for MVP persistence.
 */
import type {
  DriftSignal,
  QuestionMetric,
  TemplateMetric,
  DocumentUsageMetric,
  AppUsageMetric,
  UsageAnalytics,
  InsightsData,
} from "@/types";

// =============================================================================
// localStorage Keys
// =============================================================================

export const STORAGE_KEYS = {
  DRIFT: "brandos-insights-drift",
  USAGE: "brandos-insights-usage",
  QUESTIONS: "brandos-insights-questions",
  TEMPLATES: "brandos-insights-templates",
  LAST_DRIFT_CHECK: "brandos-insights-last-drift-check",
} as const;

// =============================================================================
// Seed Data
// =============================================================================

/**
 * Mock drift signals for initial state
 */
export const seedDriftSignals: DriftSignal[] = [
  {
    id: "drift-1",
    source: "Ask Brand",
    severity: "low",
    message: "Response used informal greeting not in Tone guidelines",
    affectedGuideline: "Tone.md",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: "drift-2",
    source: "Template Studio",
    severity: "medium",
    message: "Email template missing required disclaimer text",
    affectedGuideline: "Governance.md",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
  },
  {
    id: "drift-3",
    source: "Brand Writing",
    severity: "high",
    message: "Content uses prohibited word 'synergy' from words-to-avoid list",
    affectedGuideline: "Tone.md",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
  },
];

/**
 * Mock question metrics for Ask Brand analytics
 */
export const seedQuestionMetrics: QuestionMetric[] = [
  {
    id: "q-1",
    text: "What is our primary brand color?",
    category: "visual",
    askCount: 47,
    qualityScore: 0.95,
  },
  {
    id: "q-2",
    text: "How should we address customers in emails?",
    category: "tone",
    askCount: 38,
    qualityScore: 0.88,
  },
  {
    id: "q-3",
    text: "What is our sustainability message?",
    category: "general",
    askCount: 29,
    qualityScore: 0.92,
  },
  {
    id: "q-4",
    text: "Can we use humor in social posts?",
    category: "tone",
    askCount: 24,
    qualityScore: 0.85,
  },
  {
    id: "q-5",
    text: "What are the logo clear space requirements?",
    category: "visual",
    askCount: 21,
    qualityScore: 0.97,
  },
  {
    id: "q-6",
    text: "What approval is needed for AI-generated content?",
    category: "governance",
    askCount: 18,
    qualityScore: 0.91,
  },
  {
    id: "q-7",
    text: "What font do we use for headlines?",
    category: "visual",
    askCount: 15,
    qualityScore: 0.98,
  },
  {
    id: "q-8",
    text: "How do we describe our company in one sentence?",
    category: "general",
    askCount: 14,
    qualityScore: 0.82,
  },
  {
    id: "q-9",
    text: "What words should we avoid in marketing copy?",
    category: "tone",
    askCount: 12,
    qualityScore: 0.94,
  },
  {
    id: "q-10",
    text: "Who approves external press releases?",
    category: "governance",
    askCount: 9,
    qualityScore: 0.89,
  },
];

/**
 * Mock template metrics for Template Studio analytics
 */
export const seedTemplateMetrics: TemplateMetric[] = [
  {
    id: "template-1",
    name: "Email Newsletter",
    usageCount: 156,
    successRate: 0.94,
    trend: "up",
  },
  {
    id: "template-2",
    name: "Social Media Post",
    usageCount: 128,
    successRate: 0.97,
    trend: "up",
  },
  {
    id: "template-3",
    name: "Press Release",
    usageCount: 42,
    successRate: 0.88,
    trend: "stable",
  },
  {
    id: "template-4",
    name: "Product Description",
    usageCount: 37,
    successRate: 0.91,
    trend: "down",
  },
  {
    id: "template-5",
    name: "Blog Article",
    usageCount: 28,
    successRate: 0.85,
    trend: "stable",
  },
];

/**
 * Generate mock document usage metrics for a period
 */
function generateDocumentMetrics(period: "7d" | "30d" | "90d"): DocumentUsageMetric[] {
  const multiplier = period === "7d" ? 1 : period === "30d" ? 3 : 8;

  return [
    {
      documentId: "tone",
      documentName: "Tone.md",
      views: Math.floor(145 * multiplier),
      edits: Math.floor(12 * multiplier),
    },
    {
      documentId: "values",
      documentName: "Values.md",
      views: Math.floor(98 * multiplier),
      edits: Math.floor(5 * multiplier),
    },
    {
      documentId: "visual-codes",
      documentName: "VisualCodes.md",
      views: Math.floor(87 * multiplier),
      edits: Math.floor(8 * multiplier),
    },
    {
      documentId: "narrative",
      documentName: "Narrative.md",
      views: Math.floor(64 * multiplier),
      edits: Math.floor(3 * multiplier),
    },
    {
      documentId: "governance",
      documentName: "Governance.md",
      views: Math.floor(52 * multiplier),
      edits: Math.floor(4 * multiplier),
    },
  ];
}

/**
 * Generate mock app usage metrics for a period
 */
function generateAppMetrics(period: "7d" | "30d" | "90d"): AppUsageMetric[] {
  const multiplier = period === "7d" ? 1 : period === "30d" ? 3.5 : 10;

  return [
    {
      appId: "ask-brand",
      appName: "Ask Brand",
      queries: Math.floor(234 * multiplier),
    },
    {
      appId: "brand-writing",
      appName: "Brand Writing",
      queries: Math.floor(178 * multiplier),
    },
    {
      appId: "template-studio",
      appName: "Template Studio",
      queries: Math.floor(89 * multiplier),
    },
  ];
}

/**
 * Generate usage analytics for a specific period
 */
export function generateUsageAnalytics(period: "7d" | "30d" | "90d"): UsageAnalytics {
  const multiplier = period === "7d" ? 1 : period === "30d" ? 4 : 12;

  return {
    documentMetrics: generateDocumentMetrics(period),
    appMetrics: generateAppMetrics(period),
    versionsCreated: Math.floor(8 * multiplier),
    period,
  };
}

// =============================================================================
// localStorage Helpers
// =============================================================================

/**
 * Check if we're in a browser environment
 */
function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * Initialize insights data in localStorage if not present
 */
export function initializeInsightsData(): void {
  if (!isBrowser()) return;

  // Initialize drift signals
  if (!localStorage.getItem(STORAGE_KEYS.DRIFT)) {
    localStorage.setItem(STORAGE_KEYS.DRIFT, JSON.stringify([]));
  }

  // Initialize usage analytics (7d default)
  if (!localStorage.getItem(STORAGE_KEYS.USAGE)) {
    localStorage.setItem(
      STORAGE_KEYS.USAGE,
      JSON.stringify(generateUsageAnalytics("7d"))
    );
  }

  // Initialize question metrics
  if (!localStorage.getItem(STORAGE_KEYS.QUESTIONS)) {
    localStorage.setItem(
      STORAGE_KEYS.QUESTIONS,
      JSON.stringify(seedQuestionMetrics)
    );
  }

  // Initialize template metrics
  if (!localStorage.getItem(STORAGE_KEYS.TEMPLATES)) {
    localStorage.setItem(
      STORAGE_KEYS.TEMPLATES,
      JSON.stringify(seedTemplateMetrics)
    );
  }
}

/**
 * Get drift signals from localStorage
 */
export function getDriftSignals(): DriftSignal[] {
  if (!isBrowser()) return [];

  try {
    const data = localStorage.getItem(STORAGE_KEYS.DRIFT);
    if (!data) return [];

    const signals = JSON.parse(data) as DriftSignal[];
    // Convert timestamp strings back to Date objects
    return signals.map(s => ({
      ...s,
      timestamp: new Date(s.timestamp),
    }));
  } catch {
    return [];
  }
}

/**
 * Save drift signals to localStorage
 */
export function saveDriftSignals(signals: DriftSignal[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEYS.DRIFT, JSON.stringify(signals));
}

/**
 * Get usage analytics for a period
 */
export function getUsageAnalytics(period: "7d" | "30d" | "90d"): UsageAnalytics {
  if (!isBrowser()) return generateUsageAnalytics(period);

  try {
    const data = localStorage.getItem(STORAGE_KEYS.USAGE);
    if (!data) return generateUsageAnalytics(period);

    const analytics = JSON.parse(data) as UsageAnalytics;
    // If requested period differs, regenerate
    if (analytics.period !== period) {
      const newAnalytics = generateUsageAnalytics(period);
      localStorage.setItem(STORAGE_KEYS.USAGE, JSON.stringify(newAnalytics));
      return newAnalytics;
    }

    return analytics;
  } catch {
    return generateUsageAnalytics(period);
  }
}

/**
 * Get question metrics from localStorage
 */
export function getQuestionMetrics(): QuestionMetric[] {
  if (!isBrowser()) return seedQuestionMetrics;

  try {
    const data = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
    if (!data) return seedQuestionMetrics;
    return JSON.parse(data) as QuestionMetric[];
  } catch {
    return seedQuestionMetrics;
  }
}

/**
 * Get template metrics from localStorage
 */
export function getTemplateMetrics(): TemplateMetric[] {
  if (!isBrowser()) return seedTemplateMetrics;

  try {
    const data = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    if (!data) return seedTemplateMetrics;
    return JSON.parse(data) as TemplateMetric[];
  } catch {
    return seedTemplateMetrics;
  }
}

/**
 * Get last drift check timestamp
 */
export function getLastDriftCheck(): Date | null {
  if (!isBrowser()) return null;

  try {
    const data = localStorage.getItem(STORAGE_KEYS.LAST_DRIFT_CHECK);
    if (!data) return null;
    return new Date(data);
  } catch {
    return null;
  }
}

/**
 * Set last drift check timestamp
 */
export function setLastDriftCheck(date: Date): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEYS.LAST_DRIFT_CHECK, date.toISOString());
}

/**
 * Get all insights data
 */
export function getInsightsData(): InsightsData {
  return {
    drift: getDriftSignals(),
    usage: getUsageAnalytics("7d"),
    questions: getQuestionMetrics(),
    templates: getTemplateMetrics(),
    lastDriftCheck: getLastDriftCheck(),
  };
}

/**
 * Generate random drift signals for a drift check
 * Returns 0-3 signals with random severities
 */
export function generateDriftCheckResults(): DriftSignal[] {
  const now = new Date();
  const possibleDrifts = [
    {
      source: "Ask Brand",
      severity: "low" as const,
      message: "Response contained informal language not specified in tone guidelines",
      affectedGuideline: "Tone.md",
    },
    {
      source: "Brand Writing",
      severity: "medium" as const,
      message: "Content uses deprecated brand terminology",
      affectedGuideline: "Values.md",
    },
    {
      source: "Template Studio",
      severity: "low" as const,
      message: "Generated template missing accessibility alt text",
      affectedGuideline: "Governance.md",
    },
    {
      source: "Ask Brand",
      severity: "high" as const,
      message: "Response contradicts core brand value statement",
      affectedGuideline: "Values.md",
    },
    {
      source: "Brand Writing",
      severity: "medium" as const,
      message: "Copy uses color reference outside approved palette",
      affectedGuideline: "VisualCodes.md",
    },
    {
      source: "Template Studio",
      severity: "high" as const,
      message: "Press release template missing legal disclaimer",
      affectedGuideline: "Governance.md",
    },
  ];

  // Random number of drifts (0-3)
  const numDrifts = Math.floor(Math.random() * 4);

  if (numDrifts === 0) {
    return [];
  }

  // Shuffle and pick random drifts
  const shuffled = [...possibleDrifts].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, numDrifts);

  return selected.map((drift, index) => ({
    id: `drift-check-${now.getTime()}-${index}`,
    ...drift,
    timestamp: new Date(now.getTime() - Math.random() * 60 * 60 * 1000), // Within last hour
  }));
}

// =============================================================================
// Mock Authors for Audit Trail
// =============================================================================

export const mockAuthors = [
  "Sarah Chen",
  "Michael Park",
  "Emma Davis",
  "Alex Rivera",
  "Jordan Lee",
];

/**
 * Get unique authors from changelog
 */
export function getUniqueAuthors(entries: Array<{ author: string }>): string[] {
  const authors = new Set(entries.map(e => e.author));
  return Array.from(authors).sort();
}
