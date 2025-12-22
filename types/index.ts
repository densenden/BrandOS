/**
 * BrandOS TypeScript Type Definitions
 *
 * Central location for shared type definitions across the application.
 */

/**
 * Screen indices for navigation (0-6)
 */
export type ScreenIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Screen routing configuration
 */
export interface ScreenRoute {
  index: ScreenIndex;
  path: string;
  title: string;
  showInDock: boolean;
}

/**
 * App status for connected apps and grid items
 */
export type AppStatus = "synced" | "needs-review" | "compiling" | "error";

/**
 * Ruleset compilation status
 */
export type RulesetStatus = "compiled" | "stale" | "error";

/**
 * Theme variants
 */
export type Theme = "light" | "dark" | "code";

/**
 * App item for grid display
 */
export interface AppItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: AppStatus;
  dependencies: string[];
}

/**
 * File item for Brand Intelligence
 */
export interface FileItem {
  id: string;
  filename: string;
  description: string;
  version: string;
  lastUpdated: Date;
  icon: string;
}

/**
 * Brand document extending FileItem with content and slug
 * Used for document editing and versioning
 */
export interface BrandDocument extends FileItem {
  content: string;
  slug: string;
}

/**
 * Ruleset item for Translation Layer
 */
export interface RulesetItem {
  id: string;
  name: string;
  type: string;
  sourceDocuments: string[];
  lastCompiled: Date | null;
  status: RulesetStatus;
}

/**
 * Changelog entry for sidebar
 */
export interface ChangelogEntry {
  id: string;
  documentName: string;
  changeType: "created" | "updated" | "deleted";
  summary: string;
  timestamp: Date;
  author: string;
}

/**
 * Document version for version history
 */
export interface DocumentVersion {
  id: string;
  documentId: string;
  versionNumber: string;
  content: string;
  changeSummary: string;
  author: string;
  createdAt: Date;
}

/**
 * Impact item for change preview
 * Shows apps and rulesets affected by document changes
 */
export interface ImpactItem {
  id: string;
  name: string;
  type: "app" | "ruleset";
  status: AppStatus | RulesetStatus;
}

/**
 * Alias for ImpactItem for consistency with spec naming
 */
export type ImpactedItem = ImpactItem;

/**
 * Draft metadata for localStorage persistence
 */
export interface DraftMetadata {
  documentId: string;
  lastSaved: Date;
  hasChanges: boolean;
}

/**
 * Navigation context state
 */
export interface NavigationState {
  currentScreen: ScreenIndex;
  isAnimating: boolean;
  direction: "left" | "right" | null;
}

/**
 * Sidebar context state
 */
export interface SidebarState {
  isOpen: boolean;
  width: number;
}

/**
 * Modal context state
 */
export interface ModalState {
  isOpen: boolean;
  content: React.ReactNode | null;
  title: string;
}

/**
 * Editor tab types for DocumentEditor
 */
export type EditorTab = "edit" | "preview" | "history";

/**
 * Draft data stored in localStorage
 */
export interface DraftData {
  documentId: string;
  content: string;
  savedAt: Date;
}

// =============================================================================
// Translation Layer Types (Phase 3)
// =============================================================================

/**
 * Compilation log entry for ruleset compilation
 */
export interface CompilationLogEntry {
  timestamp: Date;
  level: "info" | "warn" | "error";
  message: string;
}

/**
 * App sync status for Translation Layer
 */
export type AppSyncStatus = "synced" | "stale" | "syncing" | "error";

/**
 * Compiled ruleset response from API
 */
export interface CompiledRulesetResponse {
  rulesetId: string;
  status: RulesetStatus;
  compiledAt: Date | null;
  compiledOutput: string | null;
  compilationLogs: CompilationLogEntry[];
  previousOutput: string | null;
  versionHash: string;
}

/**
 * Compile API response
 */
export interface CompileApiResponse {
  data: CompiledRulesetResponse | null;
  error: string | null;
}

/**
 * Impact graph node types
 */
export type ImpactNodeType = "document" | "ruleset" | "app";

/**
 * Impact graph node for visualization
 */
export interface ImpactGraphNode {
  id: string;
  name: string;
  type: ImpactNodeType;
  status: AppStatus | RulesetStatus | "active";
  icon?: string;
}

/**
 * Impact graph connection for visualization
 */
export interface ImpactGraphConnection {
  sourceId: string;
  targetId: string;
  sourceType: ImpactNodeType;
  targetType: ImpactNodeType;
}

/**
 * Ruleset detail modal tab types
 */
export type RulesetDetailTab = "output" | "logs" | "diff";

// =============================================================================
// Insights Dashboard Types
// =============================================================================

/**
 * Drift signal severity levels
 */
export type DriftSeverity = "low" | "medium" | "high";

/**
 * Drift signal for brand consistency checking
 */
export interface DriftSignal {
  id: string;
  source: string;
  severity: DriftSeverity;
  message: string;
  affectedGuideline: string;
  timestamp: Date;
}

/**
 * Question category for Ask Brand analytics
 */
export type QuestionCategory = "tone" | "visual" | "governance" | "general";

/**
 * Question metric for top questions tracking
 */
export interface QuestionMetric {
  id: string;
  text: string;
  category: QuestionCategory;
  askCount: number;
  qualityScore: number;
}

/**
 * Template metric for Template Studio analytics
 */
export interface TemplateMetric {
  id: string;
  name: string;
  usageCount: number;
  successRate: number;
  trend: "up" | "down" | "stable";
}

/**
 * Document usage metric
 */
export interface DocumentUsageMetric {
  documentId: string;
  documentName: string;
  views: number;
  edits: number;
}

/**
 * App usage metric
 */
export interface AppUsageMetric {
  appId: string;
  appName: string;
  queries: number;
}

/**
 * Usage analytics data structure
 */
export interface UsageAnalytics {
  documentMetrics: DocumentUsageMetric[];
  appMetrics: AppUsageMetric[];
  versionsCreated: number;
  period: "7d" | "30d" | "90d";
}

/**
 * Insights data stored in localStorage
 */
export interface InsightsData {
  drift: DriftSignal[];
  usage: UsageAnalytics;
  questions: QuestionMetric[];
  templates: TemplateMetric[];
  lastDriftCheck: Date | null;
}

/**
 * Audit trail filter options
 */
export interface AuditFilter {
  documentId: string | null;
  author: string | null;
  dateRange: "7d" | "30d" | "90d" | "all";
}
