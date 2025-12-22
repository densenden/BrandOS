"use client";

/**
 * BottomDock Component
 *
 * Persistent bottom navigation dock for the BrandOS shell.
 * Contains 6 icons for screens 1-6 with glass effect styling.
 * Grouped into sections: Overview | Brand System | Management
 */
import React from "react";
import {
  Home,
  FileText,
  Layers,
  Grid,
  Shield,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigation } from "@/contexts/NavigationContext";
import { DockIcon } from "./DockIcon";
import type { ScreenIndex } from "@/types";

interface BottomDockProps {
  /** Callback when long-press is detected on any icon */
  onLongPress?: (screenIndex: ScreenIndex) => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Dock sections with grouped items
 * Sections help users understand the app structure
 */
const DOCK_SECTIONS: Array<{
  id: string;
  items: Array<{
    index: ScreenIndex;
    icon: React.ReactNode;
    label: string;
  }>;
}> = [
  {
    id: "overview",
    items: [{ index: 1, icon: <Home />, label: "Home" }],
  },
  {
    id: "brand-system",
    items: [
      { index: 2, icon: <FileText />, label: "Intel" },
      { index: 3, icon: <Layers />, label: "Layer" },
      { index: 4, icon: <Grid />, label: "Apps" },
    ],
  },
  {
    id: "management",
    items: [
      { index: 5, icon: <Shield />, label: "Gov" },
      { index: 6, icon: <BarChart3 />, label: "Stats" },
    ],
  },
];

export function BottomDock({ onLongPress, className }: BottomDockProps) {
  const { currentScreen, goToScreen } = useNavigation();

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={cn(
        // Fixed positioning at bottom
        "fixed bottom-0 left-0 right-0 z-50",
        // Height: 72px to accommodate labels
        "h-[72px]",
        // Glass effect with more opacity for readability
        "bg-background/90 backdrop-blur-xl",
        "border-t border-border/30",
        // Safe area padding for home indicator
        "pb-[env(safe-area-inset-bottom)]",
        // Layout
        "flex items-center justify-center",
        className
      )}
    >
      {/* Dock container with sections */}
      <div className="flex items-center justify-center gap-1 w-full max-w-lg px-3">
        {DOCK_SECTIONS.map((section, sectionIndex) => (
          <React.Fragment key={section.id}>
            {/* Section group */}
            <div className="flex items-center gap-0.5">
              {section.items.map((item) => (
                <DockIcon
                  key={item.index}
                  icon={item.icon}
                  label={item.label}
                  isActive={currentScreen === item.index}
                  onClick={() => goToScreen(item.index)}
                  screenIndex={item.index}
                  onLongPress={
                    onLongPress ? () => onLongPress(item.index) : undefined
                  }
                />
              ))}
            </div>

            {/* Divider between sections */}
            {sectionIndex < DOCK_SECTIONS.length - 1 && (
              <div
                className="w-px h-8 bg-border/40 mx-1"
                aria-hidden="true"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
}
