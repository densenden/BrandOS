/**
 * Mock Data for BrandOS V1
 *
 * Provides mock data for screens and components before
 * real API integration is implemented.
 */
import type {
  AppItem,
  FileItem,
  RulesetItem,
  ChangelogEntry,
  AppStatus,
  RulesetStatus,
  DocumentVersion,
  BrandDocument,
  ImpactedItem,
} from "@/types";

/**
 * Core apps for the App Grid (Screen 1 - Home)
 * 4 main apps + system apps
 */
export const mockApps: AppItem[] = [
  {
    id: "ask-brand",
    name: "Ask Brand",
    description: "Query brand guidelines using natural language. Get instant, authoritative answers about voice, visual identity, and usage rules.",
    icon: "MessageSquare",
    status: "synced" as AppStatus,
    dependencies: ["Tone.md", "Values.md", "Narrative.md"],
  },
  {
    id: "brand-writing",
    name: "Brand Writing",
    description: "Write and edit content with real-time brand compliance checking. Ensures all copy aligns with tone, voice, and messaging standards.",
    icon: "PenTool",
    status: "synced" as AppStatus,
    dependencies: ["Tone.md", "Values.md"],
  },
  {
    id: "template-studio",
    name: "Template Studio",
    description: "Create and manage brand-safe templates for common deliverables. Automatic token replacement and visual code enforcement.",
    icon: "Layout",
    status: "needs-review" as AppStatus,
    dependencies: ["VisualCodes.md", "Tone.md"],
  },
  {
    id: "pdf-export",
    name: "PDF Export",
    description: "Convert Markdown to branded PDFs. Transform documents into professionally styled PDF files using Studio Sen visual identity.",
    icon: "FileDown",
    status: "synced" as AppStatus,
    dependencies: ["VisualCodes.md"],
  },
  {
    id: "settings",
    name: "Settings",
    description: "Configure Brand OS preferences, theme, and user settings.",
    icon: "Settings",
    status: "synced" as AppStatus,
    dependencies: [],
  },
  {
    id: "sync",
    name: "Sync",
    description: "View synchronization status and manage connections between brand intelligence and apps.",
    icon: "RefreshCw",
    status: "synced" as AppStatus,
    dependencies: [],
  },
  {
    id: "history",
    name: "History",
    description: "Browse version history and audit trail for all brand documents.",
    icon: "History",
    status: "synced" as AppStatus,
    dependencies: [],
  },
];

/**
 * Get only the 4 core apps (Ask Brand, Brand Writing, Template Studio, PDF Export)
 */
export const coreApps = mockApps.slice(0, 4);

/**
 * Get system apps (Settings, Sync, History)
 */
export const systemApps = mockApps.slice(4);

/**
 * Brand Intelligence files (Screen 2)
 * 5 canonical documents with versions
 */
export const mockFiles: FileItem[] = [
  {
    id: "values",
    filename: "Values.md",
    description: "Core brand values and principles that guide all decisions",
    version: "v2.3.0",
    lastUpdated: new Date("2026-01-08T10:30:00Z"),
    icon: "Heart",
  },
  {
    id: "narrative",
    filename: "Narrative.md",
    description: "Brand story, origin, and positioning in the market",
    version: "v1.8.0",
    lastUpdated: new Date("2025-12-28T14:45:00Z"),
    icon: "BookOpen",
  },
  {
    id: "tone",
    filename: "Tone.md",
    description: "Voice, tone, and language guidelines for all communications",
    version: "v3.1.0",
    lastUpdated: new Date("2026-01-18T09:15:00Z"),
    icon: "MessageCircle",
  },
  {
    id: "visual-codes",
    filename: "VisualCodes.md",
    description: "Visual identity rules including colors, typography, and spacing",
    version: "v2.0.0",
    lastUpdated: new Date("2026-01-12T16:20:00Z"),
    icon: "Palette",
  },
  {
    id: "governance",
    filename: "Governance.md",
    description: "Usage policies, approval workflows, and compliance rules",
    version: "v1.5.0",
    lastUpdated: new Date("2025-12-22T11:00:00Z"),
    icon: "Shield",
  },
];

/**
 * Document content for each canonical document
 * Keyed by document ID
 */
export const mockDocumentContent: Record<string, string> = {
  values: `# Brand Values

## Core Principles

Our brand is built on four foundational values that guide every decision we make.

### 1. Authenticity

We believe in being genuine and transparent in all communications. Our brand voice reflects who we truly are, not who we think others want us to be.

- Speak truthfully and directly
- Acknowledge mistakes openly
- Share real stories from real people

### 2. Innovation

We constantly push boundaries while respecting our heritage. Innovation isn't just about technology; it's about finding better ways to serve our community.

- Challenge conventional thinking
- Embrace experimentation
- Learn from both successes and failures

### 3. Sustainability

Environmental responsibility is woven into everything we do. We commit to practices that protect our planet for future generations.

- Reduce, reuse, recycle in all operations
- Choose sustainable materials when possible
- Measure and report our environmental impact

### 4. Community

We exist to serve and strengthen the communities where we operate. Our success is measured by the positive impact we create.

- Listen to community needs
- Invest in local initiatives
- Build lasting relationships
`,

  narrative: `# Brand Narrative

## Our Story

Founded in 2019, Studio Sen emerged from a simple observation: brands struggle to maintain consistency as they scale. What started as a consulting practice has evolved into a comprehensive Brand Operating System.

## The Problem We Solve

In a world of distributed teams and AI-generated content, maintaining brand integrity has never been more challenging. Traditional brand guidelines gather dust in PDFs while teams improvise daily decisions.

## Our Approach

We believe brand guidelines should be **living systems**, not static documents. Our platform transforms passive reference materials into active guardians of brand consistency.

### Key Differentiators

1. **Real-time Guidance**: Not just rules, but contextual recommendations
2. **AI-Native**: Built for the age of generative content
3. **Measurable Impact**: Track brand consistency across all touchpoints

## Market Position

We operate at the intersection of brand strategy and technology, serving mid-market to enterprise clients who take their brand seriously.

### Target Audience

- Brand managers seeking operational efficiency
- Creative teams needing consistent guidance
- Executive leadership measuring brand ROI

## The Future

Our vision extends beyond guidelines. We're building the infrastructure for brand-aware AI, where every piece of generated content inherently understands and respects brand boundaries.
`,

  tone: `# Tone Guidelines

## Voice Overview

Our voice is **confident but approachable**, **expert but not condescending**, and **warm but professional**.

## Core Attributes

### 1. Clear

We prioritize clarity above cleverness. Every piece of communication should be immediately understandable.

- Use simple, direct language
- Avoid jargon unless speaking to experts
- One idea per sentence when possible

### 2. Helpful

Our tone should always feel like guidance from a knowledgeable friend.

- Anticipate questions and address them
- Provide actionable next steps
- Acknowledge the reader's context

### 3. Confident

We speak with authority earned through expertise, never arrogance.

- Make definitive statements when appropriate
- Back claims with evidence
- Avoid hedging language like "maybe" or "perhaps"

## Channel Variations

### Social Media

More casual and conversational. Humor is welcome when appropriate. Emojis used sparingly and purposefully.

### Documentation

Precise and comprehensive. Technical accuracy is paramount. Examples are encouraged.

### Marketing

Aspirational and engaging. Focus on benefits over features. Storytelling is encouraged.

## Words We Love

- Transform, Enable, Empower
- Clarity, Consistency, Confidence
- Authentic, Genuine, Real

## Words We Avoid

- Synergy, Leverage, Utilize
- Revolutionary, Disruptive
- Best-in-class, World-class
`,

  "visual-codes": `# Visual Codes

## Color Palette

### Primary Colors

- **Brand Primary**: #6B3E52 (Studio Sen Mauve)
- **Brand Secondary**: #0F0520 (Deep Indigo)
- **Brand Accent**: #F97316 (Vibrant Orange)

### Semantic Colors

- **Success**: #16A34A
- **Warning**: #EAB308
- **Error**: #DC2626
- **Info**: #2563EB

### Dark Mode Adaptations

In dark mode, primary colors shift to maintain contrast:

- Primary becomes: #C490A8
- Secondary becomes: #5A4C7A
- Accent becomes: #F78B7E

## Typography

### Font Families

- **Headlines**: Inter (weight: 300-500)
- **Body**: Inter (weight: 300-400)
- **Code**: Fira Code (weight: 400)

### Scale

- Hero: 48px / 56px line-height
- H1: 32px / 40px line-height
- H2: 24px / 32px line-height
- H3: 20px / 28px line-height
- Body: 16px / 24px line-height
- Small: 14px / 20px line-height
- Caption: 12px / 16px line-height

## Spacing System

Based on 4px grid:

- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

## Glass Effects

Our signature visual treatment uses frosted glass effects:

- Background: rgba(255, 255, 255, 0.8)
- Backdrop filter: blur(16px) saturate(180%)
- Border: 1px solid rgba(255, 255, 255, 0.2)

## Logo Usage

- Minimum clear space: 1x logo height on all sides
- Minimum size: 24px height
- Always use approved color combinations
- Never stretch, rotate, or add effects
`,

  governance: `# Brand Governance

## Purpose

This document establishes the rules and processes for maintaining brand integrity across all touchpoints and stakeholders.

## Approval Workflows

### Tier 1: Self-Service

Materials that can be created without approval:

- Internal communications
- Social media posts (using approved templates)
- Standard email signatures

### Tier 2: Manager Approval

Materials requiring single approval:

- Customer-facing presentations
- Blog posts and articles
- Event materials

### Tier 3: Brand Team Approval

Materials requiring brand team sign-off:

- New campaign concepts
- Logo usage in partnerships
- Press releases

## AI Content Guidelines

### Disclosure Requirements

All AI-generated content must:

1. Be reviewed by a human before publication
2. Carry appropriate disclosure when required by context
3. Be tracked in our provenance system

### Quality Standards

AI-generated content must meet the same standards as human-created content:

- Factual accuracy verified
- Tone alignment confirmed
- Brand compliance checked

## Compliance Checklist

Before any material goes live:

- [ ] Spelling and grammar verified
- [ ] Brand colors used correctly
- [ ] Approved fonts only
- [ ] Logo usage guidelines followed
- [ ] Accessibility standards met
- [ ] Legal disclaimers included (if applicable)

## Violation Handling

1. **First occurrence**: Education and correction
2. **Repeated issues**: Escalation to manager
3. **Willful violations**: HR involvement

## Annual Review

All governance policies are reviewed annually and updated as needed. The brand team leads this process with input from legal, marketing, and executive leadership.
`,
};

/**
 * Version history for each document
 * Keyed by document ID, contains array of versions (newest first)
 */
export const mockVersionHistory: Record<string, DocumentVersion[]> = {
  values: [
    {
      id: "values-v2.3.0",
      documentId: "values",
      versionNumber: "v2.3.0",
      content: mockDocumentContent.values,
      changeSummary: "Refined sustainability commitment language",
      author: "Michael Park",
      createdAt: new Date("2026-01-08T10:30:00Z"),
    },
    {
      id: "values-v2.2.0",
      documentId: "values",
      versionNumber: "v2.2.0",
      content: mockDocumentContent.values.replace("Environmental responsibility", "Environmental stewardship"),
      changeSummary: "Updated community section with new investment goals",
      author: "Sarah Chen",
      createdAt: new Date("2025-12-28T14:20:00Z"),
    },
    {
      id: "values-v2.1.0",
      documentId: "values",
      versionNumber: "v2.1.0",
      content: mockDocumentContent.values.replace("four foundational values", "three core values"),
      changeSummary: "Added innovation as fourth core value",
      author: "Alex Rivera",
      createdAt: new Date("2025-12-17T09:45:00Z"),
    },
  ],
  narrative: [
    {
      id: "narrative-v1.8.0",
      documentId: "narrative",
      versionNumber: "v1.8.0",
      content: mockDocumentContent.narrative,
      changeSummary: "Updated market positioning for Q1 2026",
      author: "Alex Rivera",
      createdAt: new Date("2025-12-28T14:45:00Z"),
    },
    {
      id: "narrative-v1.7.0",
      documentId: "narrative",
      versionNumber: "v1.7.0",
      content: mockDocumentContent.narrative.replace("2019", "2020"),
      changeSummary: "Expanded future vision section",
      author: "Jordan Lee",
      createdAt: new Date("2025-12-19T11:30:00Z"),
    },
  ],
  tone: [
    {
      id: "tone-v3.1.0",
      documentId: "tone",
      versionNumber: "v3.1.0",
      content: mockDocumentContent.tone,
      changeSummary: "Added guidelines for social media voice variations",
      author: "Sarah Chen",
      createdAt: new Date("2026-01-18T09:15:00Z"),
    },
    {
      id: "tone-v3.0.0",
      documentId: "tone",
      versionNumber: "v3.0.0",
      content: mockDocumentContent.tone.replace("## Channel Variations", "## Platform Guidelines"),
      changeSummary: "Major rewrite of tone guidelines for clarity",
      author: "Emma Davis",
      createdAt: new Date("2026-01-05T16:00:00Z"),
    },
    {
      id: "tone-v2.5.0",
      documentId: "tone",
      versionNumber: "v2.5.0",
      content: mockDocumentContent.tone.replace("confident but approachable", "professional yet friendly"),
      changeSummary: "Added words to avoid section",
      author: "Michael Park",
      createdAt: new Date("2025-12-20T10:15:00Z"),
    },
  ],
  "visual-codes": [
    {
      id: "visual-codes-v2.0.0",
      documentId: "visual-codes",
      versionNumber: "v2.0.0",
      content: mockDocumentContent["visual-codes"],
      changeSummary: "Added dark mode color palette specifications",
      author: "Emma Davis",
      createdAt: new Date("2026-01-12T16:20:00Z"),
    },
    {
      id: "visual-codes-v1.9.0",
      documentId: "visual-codes",
      versionNumber: "v1.9.0",
      content: mockDocumentContent["visual-codes"].replace("### Dark Mode Adaptations", ""),
      changeSummary: "Updated typography scale for accessibility",
      author: "Sarah Chen",
      createdAt: new Date("2025-12-30T13:45:00Z"),
    },
  ],
  governance: [
    {
      id: "governance-v1.5.0",
      documentId: "governance",
      versionNumber: "v1.5.0",
      content: mockDocumentContent.governance,
      changeSummary: "Added AI content disclosure requirements",
      author: "Jordan Lee",
      createdAt: new Date("2025-12-22T11:00:00Z"),
    },
    {
      id: "governance-v1.4.0",
      documentId: "governance",
      versionNumber: "v1.4.0",
      content: mockDocumentContent.governance.replace("### AI Content Guidelines", ""),
      changeSummary: "Clarified approval workflow tiers",
      author: "Alex Rivera",
      createdAt: new Date("2025-12-17T09:30:00Z"),
    },
  ],
};

/**
 * Translation Layer rulesets (Screen 3)
 * 4 derived rulesets with compilation status
 */
export const mockRulesets: RulesetItem[] = [
  {
    id: "tone-ruleset",
    name: "Tone Ruleset",
    type: "Language Rules",
    sourceDocuments: ["Tone.md", "Values.md"],
    lastCompiled: new Date("2026-01-18T09:20:00Z"),
    status: "compiled" as RulesetStatus,
  },
  {
    id: "visual-ruleset",
    name: "Visual Ruleset",
    type: "Design Rules",
    sourceDocuments: ["VisualCodes.md"],
    lastCompiled: new Date("2026-01-12T16:25:00Z"),
    status: "compiled" as RulesetStatus,
  },
  {
    id: "prompt-library",
    name: "Prompt Library Specs",
    type: "AI Prompts",
    sourceDocuments: ["Tone.md", "Values.md", "Narrative.md"],
    lastCompiled: new Date("2025-12-28T15:00:00Z"),
    status: "stale" as RulesetStatus,
  },
  {
    id: "template-tokens",
    name: "Template Tokens",
    type: "Token Definitions",
    sourceDocuments: ["VisualCodes.md", "Tone.md"],
    lastCompiled: null,
    status: "error" as RulesetStatus,
  },
];

/**
 * Changelog entries for the sidebar
 * Last 5 changes with details
 */
export let mockChangelog: ChangelogEntry[] = [
  {
    id: "change-1",
    documentName: "Tone.md",
    changeType: "updated",
    summary: "Added guidelines for social media voice variations",
    timestamp: new Date("2026-01-18T09:15:00Z"),
    author: "Sarah Chen",
  },
  {
    id: "change-2",
    documentName: "VisualCodes.md",
    changeType: "updated",
    summary: "Added dark mode color palette specifications",
    timestamp: new Date("2026-01-12T16:20:00Z"),
    author: "Emma Davis",
  },
  {
    id: "change-3",
    documentName: "Values.md",
    changeType: "updated",
    summary: "Refined sustainability commitment language",
    timestamp: new Date("2026-01-08T10:30:00Z"),
    author: "Michael Park",
  },
  {
    id: "change-4",
    documentName: "Narrative.md",
    changeType: "updated",
    summary: "Updated market positioning for Q1 2026",
    timestamp: new Date("2025-12-28T14:45:00Z"),
    author: "Alex Rivera",
  },
  {
    id: "change-5",
    documentName: "Governance.md",
    changeType: "updated",
    summary: "Added AI content disclosure requirements",
    timestamp: new Date("2025-12-22T11:00:00Z"),
    author: "Jordan Lee",
  },
];

/**
 * Connected apps with extended details (Screen 4)
 */
export const mockConnectedApps = coreApps.map((app) => ({
  ...app,
  lastUpdate: new Date("2026-01-18T09:20:00Z"),
  affectedByLastChange: app.dependencies.includes("Tone.md"),
}));

/**
 * Quick actions for the home screen
 */
export const quickActions = [
  {
    id: "edit-tone",
    label: "Edit Tone",
    icon: "MessageCircle",
    action: "open-modal",
    target: "tone",
  },
  {
    id: "edit-visual",
    label: "Edit Visual Codes",
    icon: "Palette",
    action: "open-modal",
    target: "visual-codes",
  },
  {
    id: "drift-check",
    label: "Run Drift Check",
    icon: "Activity",
    action: "run-check",
    target: null,
  },
];

/**
 * Governance sections for static content (Screen 5)
 */
export const governanceSections = [
  {
    id: "guardrails",
    title: "Guardrails",
    content: `Brand guardrails define the boundaries within which all brand expressions must operate. These include:

- **Language boundaries**: Terms and phrases that are required, preferred, or prohibited
- **Visual boundaries**: Color usage limits, logo clear space requirements, imagery restrictions
- **Tonal boundaries**: Emotional registers appropriate for different contexts
- **Legal boundaries**: Trademark usage, disclaimer requirements, regulatory compliance`,
  },
  {
    id: "provenance",
    title: "Provenance & Watermarking",
    content: `All AI-generated content carries provenance metadata that tracks:

- **Generation timestamp**: When the content was created
- **Model version**: Which AI model and ruleset version was used
- **Source documents**: Which brand intelligence documents informed the output
- **Human review status**: Whether and when human review occurred
- **Watermarking**: Invisible markers for authenticity verification`,
  },
  {
    id: "audit-trail",
    title: "Audit Trail",
    content: `Every change to brand intelligence is tracked with:

- **Who**: The user who made the change
- **What**: The specific content that changed (diff view available)
- **When**: Timestamp with timezone
- **Why**: Required change summary from the author
- **Impact**: Which apps and outputs were affected by the change`,
  },
  {
    id: "bias-accessibility",
    title: "Bias & Accessibility Checks",
    content: `Automated checks run on all brand intelligence updates:

- **Inclusive language**: Scanning for potentially exclusionary terms
- **Readability scores**: Ensuring content meets accessibility standards
- **Cultural sensitivity**: Flagging region-specific concerns
- **Color contrast**: Validating visual accessibility in color specifications
- **Alt text requirements**: Enforcing image description standards`,
  },
];

/**
 * Insights placeholders for Screen 6
 */
export const insightsPlaceholders = {
  driftSignals: {
    title: "Drift Signals",
    description: "No drift detected. All apps are aligned with current brand intelligence.",
    isEmpty: true,
  },
  usageAnalytics: {
    title: "Usage Analytics",
    description: "Analytics will appear here once apps have been used.",
    isEmpty: true,
  },
  topQuestions: {
    title: "Top Questions in Ask Brand",
    items: [
      "What is our primary brand color?",
      "How should we address customers in emails?",
      "What is our sustainability message?",
      "Can we use humor in social posts?",
      "What are the logo clear space requirements?",
    ],
  },
  templateMetrics: {
    title: "Template Adoption",
    description: "Template usage metrics will appear after Template Studio is active.",
    isEmpty: true,
  },
  recentChanges: {
    title: "What We Changed and Why",
    entries: mockChangelog,
  },
};

// =============================================================================
// Document Helper Functions
// =============================================================================

/**
 * Map of document IDs to their URL-friendly slugs
 */
const documentSlugMap: Record<string, string> = {
  values: "values",
  narrative: "narrative",
  tone: "tone",
  "visual-codes": "visual-codes",
  governance: "governance",
};

/**
 * Get a brand document by ID with content and slug
 */
export function getDocumentById(id: string): BrandDocument | undefined {
  const file = mockFiles.find((f) => f.id === id);
  if (!file) return undefined;

  const content = mockDocumentContent[id];
  if (!content) return undefined;

  return {
    ...file,
    content,
    slug: documentSlugMap[id] || id,
  };
}

/**
 * Get a brand document by URL-friendly slug
 */
export function getDocumentBySlug(slug: string): BrandDocument | undefined {
  // Find the document ID that matches this slug
  const documentId = Object.entries(documentSlugMap).find(([, s]) => s === slug)?.[0];
  if (!documentId) return undefined;

  return getDocumentById(documentId);
}

/**
 * Get version history for a document, sorted newest first
 */
export function getVersionHistory(documentId: string): DocumentVersion[] {
  const versions = mockVersionHistory[documentId];
  if (!versions) return [];

  // Return sorted by createdAt descending (newest first)
  return [...versions].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateB - dateA;
  });
}

/**
 * Get the latest (most recent) version for a document
 */
export function getLatestVersion(documentId: string): DocumentVersion | undefined {
  const versions = getVersionHistory(documentId);
  return versions.length > 0 ? versions[0] : undefined;
}

/**
 * Get impacted items (apps and rulesets) for a document filename
 * Returns a flat array of ImpactedItem for use in impact preview
 */
export function getImpactedItemsForDocument(filename: string): ImpactedItem[] {
  const impactedItems: ImpactedItem[] = [];

  // Find affected apps
  const affectedApps = mockApps.filter((app) => app.dependencies.includes(filename));
  affectedApps.forEach((app) => {
    impactedItems.push({
      type: "app",
      id: app.id,
      name: app.name,
      status: app.status,
    });
  });

  // Find affected rulesets
  const affectedRulesets = mockRulesets.filter((ruleset) => ruleset.sourceDocuments.includes(filename));
  affectedRulesets.forEach((ruleset) => {
    impactedItems.push({
      type: "ruleset",
      id: ruleset.id,
      name: ruleset.name,
      status: ruleset.status,
    });
  });

  return impactedItems;
}

// =============================================================================
// Utility Functions
// =============================================================================

/**
 * Format a date for display
 */
export function formatDate(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  } else if (diffDays === 1) {
    return "Yesterday";
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  }
}

/**
 * Format a timestamp for display
 */
export function formatTimestamp(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/**
 * Parse version string to extract major, minor, patch
 */
export function parseVersion(version: string): { major: number; minor: number; patch: number } {
  const match = version.match(/v?(\d+)\.(\d+)\.(\d+)/);
  if (!match) {
    return { major: 1, minor: 0, patch: 0 };
  }
  return {
    major: parseInt(match[1], 10),
    minor: parseInt(match[2], 10),
    patch: parseInt(match[3], 10),
  };
}

/**
 * Get the next version number (increments minor version)
 */
export function getNextVersion(currentVersion: string): string {
  const { major, minor } = parseVersion(currentVersion);
  return `v${major}.${minor + 1}.0`;
}

/**
 * Create a new version entry
 */
export function createVersionEntry(
  documentId: string,
  content: string,
  changeSummary: string,
  currentVersion: string
): DocumentVersion {
  const newVersion = getNextVersion(currentVersion);
  return {
    id: `${documentId}-${newVersion}`,
    documentId,
    versionNumber: newVersion,
    content,
    changeSummary,
    author: "Current User",
    createdAt: new Date(),
  };
}

/**
 * Add a new version to the version history
 */
export function addVersionToHistory(documentId: string, version: DocumentVersion): void {
  if (!mockVersionHistory[documentId]) {
    mockVersionHistory[documentId] = [];
  }
  mockVersionHistory[documentId].unshift(version);
}

/**
 * Update a file's version and lastUpdated
 */
export function updateFileVersion(documentId: string, newVersion: string): void {
  const fileIndex = mockFiles.findIndex((f) => f.id === documentId);
  if (fileIndex !== -1) {
    mockFiles[fileIndex] = {
      ...mockFiles[fileIndex],
      version: newVersion,
      lastUpdated: new Date(),
    };
  }
}

/**
 * Update the document content
 */
export function updateDocumentContent(documentId: string, content: string): void {
  mockDocumentContent[documentId] = content;
}

/**
 * Add a changelog entry
 */
export function addChangelogEntry(entry: ChangelogEntry): void {
  mockChangelog = [entry, ...mockChangelog.slice(0, 4)];
}

/**
 * Generate a unique ID for changelog entries
 */
export function generateChangelogId(): string {
  return `change-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get impact items for a document (apps and rulesets that depend on it)
 * @deprecated Use getImpactedItemsForDocument for ImpactedItem[] format
 */
export function getImpactItems(filename: string): { apps: AppItem[]; rulesets: RulesetItem[] } {
  const affectedApps = mockApps.filter((app) => app.dependencies.includes(filename));
  const affectedRulesets = mockRulesets.filter((ruleset) => ruleset.sourceDocuments.includes(filename));
  return { apps: affectedApps, rulesets: affectedRulesets };
}

/**
 * Simple line-by-line diff algorithm
 * Returns additions (green) and deletions (red)
 */
export interface DiffLine {
  type: "unchanged" | "added" | "removed";
  content: string;
  lineNumber?: number;
}

export function computeLineDiff(oldContent: string, newContent: string): DiffLine[] {
  const oldLines = oldContent.split("\n");
  const newLines = newContent.split("\n");
  const diff: DiffLine[] = [];

  const maxLen = Math.max(oldLines.length, newLines.length);

  for (let i = 0; i < maxLen; i++) {
    const oldLine = oldLines[i];
    const newLine = newLines[i];

    if (oldLine === undefined && newLine !== undefined) {
      diff.push({ type: "added", content: newLine, lineNumber: i + 1 });
    } else if (newLine === undefined && oldLine !== undefined) {
      diff.push({ type: "removed", content: oldLine, lineNumber: i + 1 });
    } else if (oldLine !== newLine) {
      diff.push({ type: "removed", content: oldLine, lineNumber: i + 1 });
      diff.push({ type: "added", content: newLine, lineNumber: i + 1 });
    } else {
      diff.push({ type: "unchanged", content: oldLine, lineNumber: i + 1 });
    }
  }

  return diff;
}

/**
 * Get diff summary (additions and deletions count)
 */
export function getDiffSummary(diff: DiffLine[]): { additions: number; deletions: number } {
  return {
    additions: diff.filter((d) => d.type === "added").length,
    deletions: diff.filter((d) => d.type === "removed").length,
  };
}
