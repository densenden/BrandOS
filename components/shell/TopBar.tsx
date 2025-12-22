"use client";

/**
 * TopBar Component
 *
 * Persistent top navigation bar for the BrandOS shell.
 * Features glass effect, responsive heights, and animated title transitions.
 *
 * Animation features:
 * - Screen title: AnimatePresence for enter/exit with fade + slide
 * - Duration: 150ms with --ease-standard
 */
import React from "react";
import { motion, AnimatePresence, type Transition } from "framer-motion";
import { PanelRight, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigation } from "@/contexts/NavigationContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface TopBarProps {
  /** Callback when sidebar toggle is clicked */
  onSidebarToggle?: () => void;
  /** Whether the sidebar is currently open */
  isSidebarOpen?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Screen title transition variants
 * Fade + slide animation with 150ms duration
 */
const titleVariants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -8,
  },
};

/**
 * Title transition configuration
 * Duration: 150ms with ease-standard curve
 */
const titleTransition: Transition = {
  type: "tween",
  duration: 0.15,
  ease: [0.25, 0.46, 0.45, 0.94], // --ease-standard
};

/**
 * Studio Sen Logo Mark
 */
function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/studio-sen-logo.svg"
      alt="Studio Sen"
      className={cn("size-6", className)}
    />
  );
}

/**
 * Sync Status Indicator
 * Shows current sync state (placeholder for future functionality)
 */
function SyncStatusDot() {
  return (
    <div className="relative flex items-center justify-center">
      <Circle
        className="size-2 fill-green-500 stroke-green-500"
        aria-label="Synced"
      />
      <span className="sr-only">Synced</span>
    </div>
  );
}

export function TopBar({
  onSidebarToggle,
  isSidebarOpen = false,
  className,
}: TopBarProps) {
  const { currentTitle } = useNavigation();

  return (
    <header
      role="banner"
      className={cn(
        // Fixed positioning and z-index
        "fixed top-0 left-0 right-0 z-50",
        // Height: 48px mobile, 56px desktop
        "h-12 md:h-14",
        // Glass effect
        "bg-background/80 backdrop-blur-md",
        "border-b border-border/50",
        // Safe area padding for notched devices
        "pt-[env(safe-area-inset-top)]",
        // Layout
        "flex items-center justify-between px-4",
        className
      )}
    >
      {/* Left Section: Logo + Title */}
      <div className="flex items-center gap-3">
        <LogoMark />
        <span className="font-medium text-sm tracking-tight">Brand OS</span>
      </div>

      {/* Center Section: Current Screen Title with Animation */}
      <div className="absolute left-1/2 -translate-x-1/2 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentTitle}
            variants={titleVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={titleTransition}
            className="block text-sm font-medium text-muted-foreground"
          >
            {currentTitle}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Right Section: Sync Status, Sidebar Toggle, Avatar */}
      <div className="flex items-center gap-3">
        <SyncStatusDot />

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onSidebarToggle}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={isSidebarOpen}
          className="hidden md:flex"
        >
          <PanelRight
            className={cn(
              "size-4 transition-transform duration-150",
              isSidebarOpen && "rotate-180"
            )}
          />
        </Button>

        <Avatar className="size-8">
          <AvatarImage src="" alt="User avatar" />
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            U
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
