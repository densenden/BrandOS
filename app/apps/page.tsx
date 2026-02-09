"use client";

/**
 * Screen 4 - Connected Apps
 *
 * App cards for Ask Brand, Brand-Safe Writing, and Template Studio.
 * Shows sync status and last change indicators.
 *
 * Features:
 * - Large app cards with icon, title, status badge, and last update
 * - "Affected by last change" indicator
 * - Cards larger than AppGridItem with more detail
 * - Click navigates to the app route
 * - Hash navigation support for highlighting from Impact Graph
 */
import React, { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useHashNavigation } from "@/hooks/useHashNavigation";
import Link from "next/link";
import {
  MessageSquare,
  PenTool,
  Layout,
  FileDown,
  ExternalLink,
  Bell,
  LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mockConnectedApps, formatDate } from "@/lib/mockData";
import { fadeVariants, staggerContainer, staggerItem, cardHoverVariants, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { AppStatus } from "@/types";

/**
 * Icon mapping from string names to Lucide components
 */
const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  PenTool,
  Layout,
  FileDown,
};

/**
 * Route mapping for apps
 */
const routeMap: Record<string, string> = {
  "ask-brand": "/apps/ask-brand",
  "brand-writing": "/apps/writing",
  "template-studio": "/apps/templates",
  "pdf-export": "/apps/pdf-export",
};

/**
 * Status configuration for apps
 */
const statusConfig: Record<AppStatus, {
  label: string;
  variant: "default" | "secondary" | "destructive" | "outline";
  dotClass: string;
}> = {
  synced: {
    label: "Synced",
    variant: "outline",
    dotClass: "bg-green-500",
  },
  "needs-review": {
    label: "Needs Review",
    variant: "secondary",
    dotClass: "bg-orange-500",
  },
  compiling: {
    label: "Compiling",
    variant: "default",
    dotClass: "bg-blue-500 animate-pulse",
  },
  error: {
    label: "Error",
    variant: "destructive",
    dotClass: "bg-red-500",
  },
};

/**
 * Pulse animation for highlighted cards
 */
const pulseVariants = {
  initial: {
    scale: 1,
    boxShadow: "0 0 0 0 hsl(var(--primary) / 0.4)",
  },
  pulse: {
    scale: [1, 1.02, 1],
    boxShadow: [
      "0 0 0 0 hsl(var(--primary) / 0.4)",
      "0 0 0 8px hsl(var(--primary) / 0)",
      "0 0 0 0 hsl(var(--primary) / 0)",
    ],
    transition: {
      duration: 2,
      ease: "easeOut" as const,
    },
  },
};

export default function AppsPage() {
  const [highlightedAppId, setHighlightedAppId] = useState<string | null>(null);

  // Handle hash navigation from Impact Graph
  const handleHighlight = useCallback((id: string) => {
    setHighlightedAppId(id);
    // Clear highlight after animation completes
    setTimeout(() => {
      setHighlightedAppId(null);
    }, 2000);
  }, []);

  useHashNavigation({ onHighlight: handleHighlight });

  return (
    <main className="min-h-screen flex flex-col items-center py-8 px-4 md:px-8">
      {/* Header */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="text-center mb-8 max-w-lg"
      >
        <h1 className="text-2xl font-light mb-3">Connected Apps</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Three apps powered by your brand intelligence.
        </p>
      </motion.div>

      {/* App Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[800px] grid grid-cols-1 gap-4"
      >
        {mockConnectedApps.map((app) => {
          const IconComponent = iconMap[app.icon] || MessageSquare;
          const status = statusConfig[app.status];
          const route = routeMap[app.id];

          const isHighlighted = highlightedAppId === app.id;

          return (
            <motion.div
              key={app.id}
              id={app.id}
              variants={staggerItem}
            >
              <Link href={route} className="block">
                <motion.div
                  variants={isHighlighted ? pulseVariants : cardHoverVariants}
                  initial={isHighlighted ? "initial" : "rest"}
                  animate={isHighlighted ? "pulse" : undefined}
                  whileHover={isHighlighted ? undefined : "hover"}
                  transition={transitions.fast}
                  className={cn(
                    "glass-primary rounded-xl p-6 w-full text-left",
                    "transition-[border-color] duration-150",
                    "hover:border-primary/40",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    "outline-none cursor-pointer",
                    isHighlighted && "ring-2 ring-primary/50"
                  )}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className={cn(
                        "w-16 h-16",
                        "rounded-[22.37%]",
                        "bg-primary/10",
                        "flex items-center justify-center",
                        "flex-shrink-0"
                      )}
                    >
                      <IconComponent className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Title row */}
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-base font-medium text-foreground">
                          {app.name}
                        </h3>

                        {/* Status badge with dot */}
                        <Badge variant={status.variant} className="text-[10px]">
                          <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", status.dotClass)} />
                          {status.label}
                        </Badge>

                        {/* Affected indicator */}
                        {app.affectedByLastChange && (
                          <Badge variant="secondary" className="text-[10px]">
                            <Bell className="w-2.5 h-2.5 mr-1" />
                            Affected
                          </Badge>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {app.description}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        {/* Last update */}
                        <span className="text-[10px] text-muted-foreground/70">
                          Updated {formatDate(app.lastUpdate)}
                        </span>

                        {/* Dependencies */}
                        {app.dependencies.length > 0 && (
                          <div className="flex gap-1">
                            {app.dependencies.slice(0, 3).map((dep) => (
                              <Badge
                                key={dep}
                                variant="outline"
                                className="text-[9px] px-1 py-0 font-mono"
                              >
                                {dep}
                              </Badge>
                            ))}
                            {app.dependencies.length > 3 && (
                              <Badge
                                variant="outline"
                                className="text-[9px] px-1 py-0"
                              >
                                +{app.dependencies.length - 3}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Open icon */}
                    <div className="flex-shrink-0 self-center">
                      <ExternalLink className="w-4 h-4 text-muted-foreground/50" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </main>
  );
}
