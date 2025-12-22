"use client";

/**
 * Screen 1 - Home (OS Desktop)
 *
 * Primary app grid displaying 3 core apps + system apps,
 * global impact widget, and quick actions.
 *
 * Features:
 * - AppGrid component as primary content
 * - Global Impact Widget showing last changed doc and impacted apps
 * - Quick Actions row: Edit Tone, Edit Visual Codes, Run Drift Check
 * - Microcopy about change propagation
 */
import React, { useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MessageCircle, Palette, Activity, FileText } from "lucide-react";
import { AppGrid } from "@/components/home/AppGrid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useChangelog } from "@/contexts/ChangelogContext";
import { mockApps, formatDate } from "@/lib/mockData";
import { fadeVariants, slideUpVariants, transitions, staggerContainer, staggerItem } from "@/lib/motion";

/**
 * Icon mapping for quick actions
 */
const quickActionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageCircle,
  Palette,
  Activity,
};

/**
 * Quick actions configuration
 */
const quickActions = [
  {
    id: "edit-tone",
    label: "Edit Tone",
    icon: "MessageCircle",
    target: "tone",
    action: "open-modal" as const,
    enabled: true,
  },
  {
    id: "edit-visual",
    label: "Edit Visual Codes",
    icon: "Palette",
    target: "visual-codes",
    action: "open-modal" as const,
    enabled: true,
  },
  {
    id: "drift-check",
    label: "Run Drift Check",
    icon: "Activity",
    target: null,
    action: "drift-check" as const,
    enabled: true,
  },
];

export default function HomePage() {
  const router = useRouter();
  const { changelog } = useChangelog();

  // Get the most recent change
  const lastChange = changelog[0];

  // Get apps affected by the last change
  const affectedApps = lastChange
    ? mockApps.filter((app) => app.dependencies.includes(lastChange.documentName))
    : [];

  /**
   * Handle quick action click
   */
  const handleQuickAction = useCallback(
    (action: string, target: string | null) => {
      if (action === "open-modal" && target) {
        router.push(`/intelligence?open=${target}`);
      } else if (action === "drift-check") {
        // Navigate to insights with drift check action
        router.push("/insights?action=drift-check");
      }
    },
    [router]
  );

  return (
    <main className="min-h-screen flex flex-col items-center py-8 px-4 md:px-8">
      {/* Header */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={transitions.smooth}
        className="text-center mb-8"
      >
        <h1 className="text-2xl font-light mb-2">Home</h1>
        <p className="text-sm text-muted-foreground">
          Changes to Tone or Codes propagate across every connected app.
        </p>
      </motion.div>

      {/* App Grid */}
      <motion.div
        variants={slideUpVariants}
        initial="hidden"
        animate="visible"
        transition={{ ...transitions.smooth, delay: 0.1 }}
        className="w-full max-w-[600px] mb-10"
      >
        <AppGrid apps={mockApps} />
      </motion.div>

      {/* Global Impact Widget */}
      {lastChange && (
        <motion.div
          variants={slideUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...transitions.smooth, delay: 0.2 }}
          className="w-full max-w-[600px] mb-8"
        >
          <div className="glass-primary rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-foreground">
                Last Change
              </span>
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-foreground">
                  {lastChange.documentName}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(lastChange.timestamp)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {lastChange.summary}
              </p>
            </div>

            {affectedApps.length > 0 && (
              <div>
                <span className="text-[10px] text-muted-foreground/70 block mb-2">
                  Impacted Apps
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {affectedApps.map((app) => (
                    <Badge
                      key={app.id}
                      variant={app.status === "synced" ? "outline" : "secondary"}
                      className="text-[10px]"
                    >
                      {app.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[600px]"
      >
        <motion.div variants={staggerItem} className="mb-3">
          <span className="text-xs text-muted-foreground">Quick Actions</span>
        </motion.div>

        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => {
            const IconComponent = quickActionIcons[action.icon] || Activity;

            return (
              <motion.div key={action.id} variants={staggerItem}>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => handleQuickAction(action.action, action.target)}
                >
                  <IconComponent className="w-3.5 h-3.5 mr-1.5" />
                  {action.label}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </main>
  );
}
