"use client";

/**
 * ImpactGraph Component
 *
 * Three-column visualization showing dependencies between:
 * - Brand Documents (left)
 * - Rulesets (center)
 * - Connected Apps (right)
 *
 * Features:
 * - SVG lines connecting dependencies
 * - Hover highlighting of connected items
 * - Click navigation to related pages
 * - Responsive layout (stacked on mobile)
 */
import React, { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ImpactNode } from "./ImpactNode";
import { mockFiles, mockRulesets, coreApps, getImpactItems } from "@/lib/mockData";
import { mockAppSyncData } from "@/lib/mockCompiledRulesets";
import { staggerContainer, staggerItem, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useImpactGraphKeyboard } from "@/hooks/useImpactGraphKeyboard";
import type { ImpactNodeType, ImpactGraphConnection, AppSyncStatus } from "@/types";

interface ImpactGraphProps {
  /** Handler when a ruleset is clicked */
  onRulesetClick?: (rulesetId: string) => void;
  /** Document filename to highlight (for return navigation) */
  highlightedDocument?: string | null;
  /** Additional class names */
  className?: string;
}

/**
 * Build connections between nodes based on dependencies
 */
function buildConnections(): ImpactGraphConnection[] {
  const connections: ImpactGraphConnection[] = [];

  // Document -> Ruleset connections
  mockRulesets.forEach((ruleset) => {
    ruleset.sourceDocuments.forEach((docFilename) => {
      connections.push({
        sourceId: docFilename,
        targetId: ruleset.id,
        sourceType: "document",
        targetType: "ruleset",
      });
    });
  });

  // Ruleset -> App connections (via document dependencies)
  coreApps.forEach((app) => {
    // Find rulesets that share source documents with this app
    mockRulesets.forEach((ruleset) => {
      const sharedDocs = ruleset.sourceDocuments.filter((doc) =>
        app.dependencies.includes(doc)
      );
      if (sharedDocs.length > 0) {
        connections.push({
          sourceId: ruleset.id,
          targetId: app.id,
          sourceType: "ruleset",
          targetType: "app",
        });
      }
    });
  });

  return connections;
}

/**
 * Get app sync status for display
 */
function getAppSyncStatus(appId: string): AppSyncStatus {
  return mockAppSyncData[appId]?.syncStatus || "synced";
}

export function ImpactGraph({ onRulesetClick, highlightedDocument, className }: ImpactGraphProps) {
  const router = useRouter();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [connections] = useState<ImpactGraphConnection[]>(buildConnections);
  const containerRef = useRef<HTMLDivElement>(null);
  const [linePositions, setLinePositions] = useState<
    Array<{ x1: number; y1: number; x2: number; y2: number; id: string }>
  >([]);

  /**
   * Build node positions for keyboard navigation
   */
  const nodePositions = useMemo(() => {
    const positions: Array<{ id: string; column: number; row: number }> = [];

    // Documents (column 0)
    mockFiles.forEach((file, index) => {
      positions.push({ id: file.filename, column: 0, row: index });
    });

    // Rulesets (column 1)
    mockRulesets.forEach((ruleset, index) => {
      positions.push({ id: ruleset.id, column: 1, row: index });
    });

    // Apps (column 2)
    coreApps.forEach((app, index) => {
      positions.push({ id: app.id, column: 2, row: index });
    });

    return positions;
  }, []);

  /**
   * Handle node activation from keyboard
   */
  const handleNodeActivate = useCallback(
    (nodeId: string) => {
      // Check if it's a document
      const isDocument = mockFiles.some((f) => f.filename === nodeId);
      if (isDocument) {
        const slug = nodeId.replace(".md", "").toLowerCase();
        router.push(`/intelligence?open=${slug}&from=impact-graph`);
        return;
      }

      // Check if it's a ruleset
      const isRuleset = mockRulesets.some((r) => r.id === nodeId);
      if (isRuleset) {
        onRulesetClick?.(nodeId);
        return;
      }

      // Check if it's an app
      const isApp = coreApps.some((a) => a.id === nodeId);
      if (isApp) {
        router.push(`/apps#${nodeId}`);
      }
    },
    [router, onRulesetClick]
  );

  /**
   * Keyboard navigation hook
   */
  const { focusedNodeId, handleKeyDown, getNodeTabIndex } = useImpactGraphKeyboard({
    nodes: nodePositions,
    onActivate: handleNodeActivate,
    containerRef: containerRef as React.RefObject<HTMLElement>,
  });

  /**
   * Get connected node IDs for a given node
   */
  const getConnectedNodes = useCallback(
    (nodeId: string): Set<string> => {
      const connected = new Set<string>();
      connected.add(nodeId);

      connections.forEach((conn) => {
        if (conn.sourceId === nodeId || conn.sourceId.includes(nodeId)) {
          connected.add(conn.targetId);
        }
        if (conn.targetId === nodeId) {
          connected.add(conn.sourceId);
        }
      });

      // Also get transitive connections
      const transitiveConnections = new Set<string>();
      connected.forEach((id) => {
        connections.forEach((conn) => {
          if (conn.sourceId === id || conn.sourceId.includes(id)) {
            transitiveConnections.add(conn.targetId);
          }
          if (conn.targetId === id) {
            transitiveConnections.add(conn.sourceId);
          }
        });
      });

      transitiveConnections.forEach((id) => connected.add(id));
      return connected;
    },
    [connections]
  );

  /**
   * Check if a node is connected to the hovered or highlighted document
   */
  const isNodeHighlighted = useCallback(
    (nodeId: string): boolean => {
      // Check for hover highlighting
      if (hoveredNode) {
        const connectedNodes = getConnectedNodes(hoveredNode);
        return connectedNodes.has(nodeId);
      }
      // Check for return navigation highlighting
      if (highlightedDocument) {
        const connectedNodes = getConnectedNodes(highlightedDocument);
        return connectedNodes.has(nodeId);
      }
      return false;
    },
    [hoveredNode, highlightedDocument, getConnectedNodes]
  );

  /**
   * Check if a node should show "Just edited" badge
   */
  const isJustEdited = useCallback(
    (nodeId: string): boolean => {
      return highlightedDocument === nodeId;
    },
    [highlightedDocument]
  );

  /**
   * Check if a connection is highlighted
   */
  const isConnectionHighlighted = useCallback(
    (conn: ImpactGraphConnection): boolean => {
      const activeNode = hoveredNode || highlightedDocument;
      if (!activeNode) return false;
      const connectedNodes = getConnectedNodes(activeNode);
      return (
        (connectedNodes.has(conn.sourceId) || conn.sourceId.includes(activeNode)) &&
        connectedNodes.has(conn.targetId)
      );
    },
    [hoveredNode, highlightedDocument, getConnectedNodes]
  );

  /**
   * Calculate line positions between connected nodes
   */
  const calculateLinePositions = useCallback(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    const newPositions: typeof linePositions = [];

    connections.forEach((conn, index) => {
      // Find source and target elements
      const sourceEl = container.querySelector(
        `[data-testid="impact-node-${conn.sourceId}"]`
      );
      const targetEl = container.querySelector(
        `[data-testid="impact-node-${conn.targetId}"]`
      );

      if (sourceEl && targetEl) {
        const sourceRect = sourceEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        // Calculate positions relative to container
        const x1 = sourceRect.right - containerRect.left;
        const y1 = sourceRect.top + sourceRect.height / 2 - containerRect.top;
        const x2 = targetRect.left - containerRect.left;
        const y2 = targetRect.top + targetRect.height / 2 - containerRect.top;

        newPositions.push({
          x1,
          y1,
          x2,
          y2,
          id: `${conn.sourceId}-${conn.targetId}-${index}`,
        });
      }
    });

    setLinePositions(newPositions);
  }, [connections]);

  /**
   * Recalculate line positions on mount and resize
   */
  useEffect(() => {
    calculateLinePositions();

    const handleResize = () => {
      calculateLinePositions();
    };

    window.addEventListener("resize", handleResize);
    // Also recalculate after a short delay to ensure DOM is ready
    const timer = setTimeout(calculateLinePositions, 100);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [calculateLinePositions]);

  /**
   * Handle document click - navigate to intelligence page with source context
   */
  const handleDocumentClick = useCallback(
    (docFilename: string) => {
      // Extract document slug from filename
      const slug = docFilename.replace(".md", "").toLowerCase();
      router.push(`/intelligence?open=${slug}&from=impact-graph`);
    },
    [router]
  );

  /**
   * Handle app click - navigate to apps page
   */
  const handleAppClick = useCallback(
    (appId: string) => {
      router.push(`/apps#${appId}`);
    },
    [router]
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
      onKeyDown={handleKeyDown}
      role="grid"
      aria-label="Impact graph showing dependencies between documents, rulesets, and apps"
    >
      {/* SVG Connection Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--line-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--line-accent)" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="lineGradientHighlighted" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--line-primary)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--line-accent)" stopOpacity="1" />
          </linearGradient>
        </defs>
        {linePositions.map((pos, index) => {
          const conn = connections[index];
          const highlighted = conn ? isConnectionHighlighted(conn) : false;

          return (
            <motion.path
              key={pos.id}
              d={`M ${pos.x1} ${pos.y1} C ${pos.x1 + 40} ${pos.y1}, ${pos.x2 - 40} ${pos.y2}, ${pos.x2} ${pos.y2}`}
              fill="none"
              stroke={highlighted ? "url(#lineGradientHighlighted)" : "url(#lineGradient)"}
              strokeWidth={highlighted ? 2 : 1.5}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: (hoveredNode || highlightedDocument) ? (highlighted ? 1 : 0.2) : 0.6,
              }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            />
          );
        })}
      </svg>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 relative z-10">
        {/* Documents Column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          <h3 className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Brand Documents
          </h3>
          {mockFiles.map((file) => (
            <motion.div key={file.id} variants={staggerItem}>
              <ImpactNode
                id={file.filename}
                name={file.filename}
                type="document"
                status="active"
                isHighlighted={isNodeHighlighted(file.filename) || focusedNodeId === file.filename}
                isDimmed={hoveredNode !== null && !isNodeHighlighted(file.filename)}
                showJustEdited={isJustEdited(file.filename)}
                tabIndex={getNodeTabIndex(file.filename)}
                onClick={() => handleDocumentClick(file.filename)}
                onMouseEnter={() => setHoveredNode(file.filename)}
                onMouseLeave={() => setHoveredNode(null)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Rulesets Column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          <h3 className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Rulesets
          </h3>
          {mockRulesets.map((ruleset) => (
            <motion.div key={ruleset.id} variants={staggerItem}>
              <ImpactNode
                id={ruleset.id}
                name={ruleset.name}
                type="ruleset"
                status={ruleset.status}
                isHighlighted={isNodeHighlighted(ruleset.id) || focusedNodeId === ruleset.id}
                isDimmed={hoveredNode !== null && !isNodeHighlighted(ruleset.id)}
                tabIndex={getNodeTabIndex(ruleset.id)}
                onClick={() => onRulesetClick?.(ruleset.id)}
                onMouseEnter={() => setHoveredNode(ruleset.id)}
                onMouseLeave={() => setHoveredNode(null)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Apps Column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          <h3 className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Connected Apps
          </h3>
          {coreApps.map((app) => {
            const syncStatus = getAppSyncStatus(app.id);
            // Map sync status to app status for display
            const displayStatus =
              syncStatus === "stale"
                ? "needs-review"
                : syncStatus === "syncing"
                  ? "compiling"
                  : syncStatus === "error"
                    ? "error"
                    : "synced";

            return (
              <motion.div key={app.id} variants={staggerItem}>
                <ImpactNode
                  id={app.id}
                  name={app.name}
                  type="app"
                  status={displayStatus}
                  isHighlighted={isNodeHighlighted(app.id) || focusedNodeId === app.id}
                  isDimmed={hoveredNode !== null && !isNodeHighlighted(app.id)}
                  tabIndex={getNodeTabIndex(app.id)}
                  onClick={() => handleAppClick(app.id)}
                  onMouseEnter={() => setHoveredNode(app.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
