"use client";

/**
 * useImpactGraphKeyboard Hook
 *
 * Provides keyboard navigation for the Impact Graph.
 * - Arrow keys navigate between nodes
 * - Enter activates the focused node
 * - Escape clears focus
 */
import { useState, useCallback, useEffect, useRef } from "react";

interface NodePosition {
  id: string;
  column: number; // 0 = documents, 1 = rulesets, 2 = apps
  row: number;
}

interface UseImpactGraphKeyboardOptions {
  /** All node positions in the graph */
  nodes: NodePosition[];
  /** Callback when a node is activated (Enter key) */
  onActivate?: (nodeId: string) => void;
  /** Container ref for focus management */
  containerRef: React.RefObject<HTMLElement>;
}

interface UseImpactGraphKeyboardResult {
  /** Currently focused node ID */
  focusedNodeId: string | null;
  /** Set focused node programmatically */
  setFocusedNodeId: (id: string | null) => void;
  /** Keyboard event handler for the container */
  handleKeyDown: (event: React.KeyboardEvent) => void;
  /** Tab index for nodes based on focus state */
  getNodeTabIndex: (nodeId: string) => number;
}

export function useImpactGraphKeyboard({
  nodes,
  onActivate,
  containerRef,
}: UseImpactGraphKeyboardOptions): UseImpactGraphKeyboardResult {
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const isNavigating = useRef(false);

  /**
   * Get node by ID
   */
  const getNodeById = useCallback(
    (id: string): NodePosition | undefined => {
      return nodes.find((n) => n.id === id);
    },
    [nodes]
  );

  /**
   * Get nodes in a specific column
   */
  const getNodesInColumn = useCallback(
    (column: number): NodePosition[] => {
      return nodes.filter((n) => n.column === column).sort((a, b) => a.row - b.row);
    },
    [nodes]
  );

  /**
   * Find nearest node in target column at similar row position
   */
  const findNearestInColumn = useCallback(
    (currentNode: NodePosition, targetColumn: number): NodePosition | undefined => {
      const columnNodes = getNodesInColumn(targetColumn);
      if (columnNodes.length === 0) return undefined;

      // Find node at same row, or closest
      const sameRow = columnNodes.find((n) => n.row === currentNode.row);
      if (sameRow) return sameRow;

      // Find closest row
      let closest = columnNodes[0];
      let minDiff = Math.abs(closest.row - currentNode.row);

      for (const node of columnNodes) {
        const diff = Math.abs(node.row - currentNode.row);
        if (diff < minDiff) {
          minDiff = diff;
          closest = node;
        }
      }

      return closest;
    },
    [getNodesInColumn]
  );

  /**
   * Move focus in a direction
   */
  const moveFocus = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      if (nodes.length === 0) return;

      // If no current focus, start at first document
      if (!focusedNodeId) {
        const firstNode = getNodesInColumn(0)[0] || nodes[0];
        setFocusedNodeId(firstNode.id);
        return;
      }

      const currentNode = getNodeById(focusedNodeId);
      if (!currentNode) return;

      let targetNode: NodePosition | undefined;

      switch (direction) {
        case "up": {
          const columnNodes = getNodesInColumn(currentNode.column);
          const currentIndex = columnNodes.findIndex((n) => n.id === currentNode.id);
          if (currentIndex > 0) {
            targetNode = columnNodes[currentIndex - 1];
          }
          break;
        }
        case "down": {
          const columnNodes = getNodesInColumn(currentNode.column);
          const currentIndex = columnNodes.findIndex((n) => n.id === currentNode.id);
          if (currentIndex < columnNodes.length - 1) {
            targetNode = columnNodes[currentIndex + 1];
          }
          break;
        }
        case "left": {
          if (currentNode.column > 0) {
            targetNode = findNearestInColumn(currentNode, currentNode.column - 1);
          }
          break;
        }
        case "right": {
          if (currentNode.column < 2) {
            targetNode = findNearestInColumn(currentNode, currentNode.column + 1);
          }
          break;
        }
      }

      if (targetNode) {
        setFocusedNodeId(targetNode.id);
      }
    },
    [nodes, focusedNodeId, getNodeById, getNodesInColumn, findNearestInColumn]
  );

  /**
   * Handle keyboard events
   */
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      // Only handle if focus is within the graph
      if (!containerRef.current?.contains(event.target as Node)) return;

      switch (event.key) {
        case "ArrowUp":
          event.preventDefault();
          moveFocus("up");
          isNavigating.current = true;
          break;
        case "ArrowDown":
          event.preventDefault();
          moveFocus("down");
          isNavigating.current = true;
          break;
        case "ArrowLeft":
          event.preventDefault();
          moveFocus("left");
          isNavigating.current = true;
          break;
        case "ArrowRight":
          event.preventDefault();
          moveFocus("right");
          isNavigating.current = true;
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          if (focusedNodeId) {
            onActivate?.(focusedNodeId);
          }
          break;
        case "Escape":
          event.preventDefault();
          setFocusedNodeId(null);
          isNavigating.current = false;
          break;
      }
    },
    [containerRef, moveFocus, focusedNodeId, onActivate]
  );

  /**
   * Focus the actual DOM element when focusedNodeId changes
   */
  useEffect(() => {
    if (focusedNodeId && containerRef.current && isNavigating.current) {
      const element = containerRef.current.querySelector(
        `[data-testid="impact-node-${focusedNodeId}"]`
      ) as HTMLElement | null;
      if (element) {
        element.focus();
      }
    }
  }, [focusedNodeId, containerRef]);

  /**
   * Get tab index for a node
   */
  const getNodeTabIndex = useCallback(
    (nodeId: string): number => {
      // If no node is focused, first node gets tabindex 0
      if (!focusedNodeId) {
        const firstNode = getNodesInColumn(0)[0] || nodes[0];
        return nodeId === firstNode?.id ? 0 : -1;
      }
      // Otherwise, only focused node gets tabindex 0
      return nodeId === focusedNodeId ? 0 : -1;
    },
    [focusedNodeId, nodes, getNodesInColumn]
  );

  return {
    focusedNodeId,
    setFocusedNodeId,
    handleKeyDown,
    getNodeTabIndex,
  };
}
