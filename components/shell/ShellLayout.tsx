"use client";

/**
 * ShellLayout Component
 *
 * Main layout wrapper that composes TopBar, BottomDock, and RightSidebar.
 * Provides the persistent chrome for the BrandOS interface.
 */
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs } from "@/lib/motion";
import { useSidebar } from "@/hooks/useSidebar";
import { TopBar } from "./TopBar";
import { BottomDock } from "./BottomDock";
import { RightSidebar } from "./RightSidebar";
import type { ScreenIndex } from "@/types";

interface ShellLayoutProps {
  /** Child content to render in the main area */
  children: React.ReactNode;
  /** Additional CSS classes for the layout */
  className?: string;
  /** Callback when long-press is detected on dock icons */
  onDockLongPress?: (screenIndex: ScreenIndex) => void;
}

export function ShellLayout({
  children,
  className,
  onDockLongPress,
}: ShellLayoutProps) {
  const { isOpen: isSidebarOpen, toggle: toggleSidebar, close: closeSidebar } =
    useSidebar();

  return (
    <div
      className={cn(
        // Full viewport container
        "min-h-screen w-screen",
        // Flex layout for sidebar push behavior
        "flex flex-col",
        // Background
        "bg-background",
        className
      )}
    >
      {/* Top Bar - Fixed at top */}
      <TopBar
        onSidebarToggle={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Main content area with sidebar */}
      <div className="flex flex-1 pt-12 md:pt-14 pb-16 md:pb-18">
        {/* Main content - shrinks when sidebar opens */}
        <motion.main
          className={cn(
            "flex-1 overflow-auto",
            // Account for safe areas
            "px-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
          )}
          animate={{
            // Content shrinks left when sidebar opens
            marginRight: isSidebarOpen ? 0 : 0,
          }}
          transition={springs.smooth}
        >
          {children}
        </motion.main>

        {/* Right Sidebar - push behavior */}
        <RightSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      </div>

      {/* Bottom Dock - Fixed at bottom */}
      <BottomDock onLongPress={onDockLongPress} />
    </div>
  );
}
