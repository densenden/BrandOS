"use client";

/**
 * AppSyncStatus Component
 *
 * Displays sync status for connected apps with the Translation Layer.
 * Shows status indicator, last sync time, and manual refresh button.
 *
 * Features:
 * - Status states: synced, stale, syncing, error
 * - Manual refresh button for stale apps
 * - Last sync timestamp display
 * - Animated status indicators
 */
import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  AlertCircle,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatTimestamp } from "@/lib/mockData";
import { mockAppSyncData } from "@/lib/mockCompiledRulesets";
import { springs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { AppSyncStatus as AppSyncStatusType } from "@/types";

interface AppSyncStatusProps {
  /** App ID */
  appId: string;
  /** App name for display */
  appName: string;
  /** Sync handler when refresh is clicked */
  onSync?: (appId: string) => Promise<void>;
  /** Additional class names */
  className?: string;
}

/**
 * Status configuration for display
 */
const syncStatusConfig: Record<
  AppSyncStatusType,
  {
    icon: typeof CheckCircle;
    label: string;
    variant: "default" | "secondary" | "destructive" | "outline";
    dotClass: string;
    textClass: string;
  }
> = {
  synced: {
    icon: CheckCircle,
    label: "Synced",
    variant: "outline",
    dotClass: "bg-green-500",
    textClass: "text-green-600 dark:text-green-400",
  },
  stale: {
    icon: AlertTriangle,
    label: "Needs Sync",
    variant: "secondary",
    dotClass: "bg-orange-500",
    textClass: "text-orange-600 dark:text-orange-400",
  },
  syncing: {
    icon: RefreshCw,
    label: "Syncing",
    variant: "default",
    dotClass: "bg-blue-500 animate-pulse",
    textClass: "text-blue-600 dark:text-blue-400",
  },
  error: {
    icon: AlertCircle,
    label: "Sync Error",
    variant: "destructive",
    dotClass: "bg-red-500",
    textClass: "text-red-600 dark:text-red-400",
  },
};

export function AppSyncStatus({
  appId,
  appName,
  onSync,
  className,
}: AppSyncStatusProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Get sync data for this app
  const syncData = mockAppSyncData[appId];
  const status: AppSyncStatusType = isSyncing
    ? "syncing"
    : syncData?.syncStatus || "synced";
  const config = syncStatusConfig[status];
  const StatusIcon = config.icon;

  /**
   * Handle sync button click
   */
  const handleSync = useCallback(async () => {
    if (!onSync || isSyncing) return;

    setIsSyncing(true);
    try {
      await onSync(appId);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error("Sync failed:", error);
    } finally {
      setIsSyncing(false);
    }
  }, [appId, onSync, isSyncing]);

  return (
    <div
      className={cn(
        "glass-primary rounded-lg p-3 flex items-center justify-between gap-3",
        className
      )}
    >
      {/* App info and status */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Status icon */}
        <div
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
            status === "synced" && "bg-green-500/10",
            status === "stale" && "bg-orange-500/10",
            status === "syncing" && "bg-blue-500/10",
            status === "error" && "bg-red-500/10"
          )}
        >
          <StatusIcon
            className={cn(
              "w-4 h-4",
              config.textClass,
              isSyncing && "animate-spin"
            )}
          />
        </div>

        {/* Name and last sync */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-foreground truncate">
              {appName}
            </span>
            <Badge variant={config.variant} className="text-[10px] flex-shrink-0">
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full mr-1.5",
                  config.dotClass
                )}
              />
              {showSuccess ? "Synced!" : config.label}
            </Badge>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 text-muted-foreground/70" />
            <span className="text-[10px] text-muted-foreground/70">
              {syncData?.lastSynced
                ? `Last synced ${formatTimestamp(syncData.lastSynced)}`
                : "Never synced"}
            </span>
          </div>
        </div>
      </div>

      {/* Sync button - only show for stale or error status */}
      {(status === "stale" || status === "error") && onSync && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={springs.snappy}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={handleSync}
            disabled={isSyncing}
            className="h-7 text-[10px] px-2.5"
          >
            <RefreshCw
              className={cn(
                "w-3 h-3 mr-1",
                isSyncing && "animate-spin"
              )}
            />
            {isSyncing ? "Syncing..." : "Sync Now"}
          </Button>
        </motion.div>
      )}

      {/* Success checkmark animation */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={springs.snappy}
        >
          <CheckCircle className="w-5 h-5 text-green-500" />
        </motion.div>
      )}
    </div>
  );
}

/**
 * AppSyncStatusList Component
 *
 * Displays sync status for multiple apps in a list.
 */
interface AppSyncStatusListProps {
  /** List of apps to display */
  apps: Array<{ id: string; name: string }>;
  /** Sync handler */
  onSync?: (appId: string) => Promise<void>;
  /** Additional class names */
  className?: string;
}

export function AppSyncStatusList({
  apps,
  onSync,
  className,
}: AppSyncStatusListProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {apps.map((app) => (
        <AppSyncStatus
          key={app.id}
          appId={app.id}
          appName={app.name}
          onSync={onSync}
        />
      ))}
    </div>
  );
}
