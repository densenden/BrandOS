"use client";

/**
 * RightSidebar Component
 *
 * Toggleable right sidebar with push behavior (not overlay).
 * Contains Brand Changelog and Impact Widget placeholders.
 */
import React from "react";
import { motion } from "framer-motion";
import { X, Clock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface RightSidebarProps {
  /** Whether the sidebar is currently open */
  isOpen: boolean;
  /** Callback when close button is clicked */
  onClose: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Mock changelog entries for placeholder content
 */
const MOCK_CHANGELOG = [
  {
    id: "1",
    document: "Tone.md",
    change: "Updated voice guidelines",
    time: "2 hours ago",
  },
  {
    id: "2",
    document: "VisualCodes.md",
    change: "Added new color variants",
    time: "Yesterday",
  },
  {
    id: "3",
    document: "Values.md",
    change: "Refined core principles",
    time: "3 days ago",
  },
  {
    id: "4",
    document: "Narrative.md",
    change: "Updated brand story",
    time: "1 week ago",
  },
  {
    id: "5",
    document: "Governance.md",
    change: "New approval workflow",
    time: "2 weeks ago",
  },
];

/**
 * Mock affected apps for Impact Widget
 */
const MOCK_AFFECTED_APPS = [
  { id: "1", name: "Ask Brand", status: "needs-review" as const },
  { id: "2", name: "Brand-Safe Writing", status: "synced" as const },
  { id: "3", name: "Template Studio", status: "compiling" as const },
];

/**
 * Status badge variant mapping
 */
function getStatusBadgeVariant(status: string) {
  switch (status) {
    case "synced":
      return "default";
    case "needs-review":
      return "secondary";
    case "compiling":
      return "outline";
    default:
      return "default";
  }
}

export function RightSidebar({
  isOpen,
  onClose,
  className,
}: RightSidebarProps) {
  return (
    <motion.aside
      data-testid="right-sidebar"
      data-state={isOpen ? "open" : "closed"}
      initial={false}
      animate={{
        width: isOpen ? 280 : 0,
        opacity: isOpen ? 1 : 0,
      }}
      transition={springs.smooth}
      className={cn(
        // Not fixed/absolute - part of flex layout for push behavior
        "relative flex-shrink-0 overflow-hidden",
        // Glass effect
        "bg-background/80 backdrop-blur-md",
        "border-l border-border/50",
        // Hide on mobile by default
        "hidden md:block",
        className
      )}
    >
      {/* Inner content wrapper with fixed width */}
      <div className="w-[280px] h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <h2 className="font-medium text-sm">Activity</h2>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* Brand Changelog Section */}
          <section className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="size-4 text-muted-foreground" />
              <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Recent Changes
              </h3>
            </div>

            <ul className="space-y-3">
              {MOCK_CHANGELOG.map((entry) => (
                <li
                  key={entry.id}
                  className="group cursor-pointer rounded-lg p-2 -mx-2 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {entry.document}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {entry.change}
                      </p>
                    </div>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                      {entry.time}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Divider */}
          <div className="mx-4 border-t border-border/50" />

          {/* Impact Widget Section */}
          <section className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="size-4 text-muted-foreground" />
              <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Affected Apps
              </h3>
            </div>

            <ul className="space-y-2">
              {MOCK_AFFECTED_APPS.map((app) => (
                <li
                  key={app.id}
                  className="flex items-center justify-between p-2 rounded-lg bg-muted/30"
                >
                  <span className="text-sm">{app.name}</span>
                  <Badge variant={getStatusBadgeVariant(app.status)}>
                    {app.status === "needs-review" ? "Review" : app.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </motion.aside>
  );
}
