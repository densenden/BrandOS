"use client";

/**
 * Screen 5 - Governance
 *
 * Static content sections for guardrails, provenance,
 * audit trails, and bias/accessibility checks.
 *
 * Features:
 * - Accordion pattern for section navigation
 * - Markdown-style text blocks
 * - Expandable/collapsible sections
 */
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Shield, Fingerprint, History, Eye, type LucideProps } from "lucide-react";
import { governanceSections } from "@/lib/mockData";
import { fadeVariants, staggerContainer, staggerItem, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Icon mapping for sections
 */
const sectionIcons: Record<string, React.ComponentType<LucideProps>> = {
  guardrails: Shield,
  provenance: Fingerprint,
  "audit-trail": History,
  "bias-accessibility": Eye,
};

export default function GovernancePage() {
  const [openSections, setOpenSections] = useState<string[]>(["guardrails"]);

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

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
        <h1 className="text-2xl font-light mb-3">Governance</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Guardrails, provenance, and compliance controls.
        </p>
      </motion.div>

      {/* Accordion Sections */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[800px] space-y-3"
      >
        {governanceSections.map((section) => {
          const isOpen = openSections.includes(section.id);
          const IconComponent = sectionIcons[section.id] || Shield;

          return (
            <motion.div
              key={section.id}
              variants={staggerItem}
              className="glass-primary rounded-xl overflow-hidden"
            >
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className={cn(
                  "w-full flex items-center justify-between p-4",
                  "text-left",
                  "transition-colors duration-150",
                  "hover:bg-primary/5",
                  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  "outline-none"
                )}
                aria-expanded={isOpen}
                aria-controls={`section-${section.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <IconComponent className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {section.title}
                  </span>
                </div>

                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={transitions.fast}
                >
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </motion.div>
              </button>

              {/* Section Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`section-${section.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={transitions.smooth}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-0">
                      <div className="pl-11">
                        {/* Render content with basic markdown-style formatting */}
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                          {section.content.split("\n\n").map((paragraph, idx) => {
                            // Check if it's a list item
                            if (paragraph.startsWith("- ")) {
                              const items = paragraph.split("\n");
                              return (
                                <ul key={idx} className="list-none space-y-2 my-3 text-xs">
                                  {items.map((item, itemIdx) => {
                                    // Extract bold text
                                    const match = item.match(/^\- \*\*(.+?)\*\*: (.+)$/);
                                    if (match) {
                                      return (
                                        <li key={itemIdx} className="text-muted-foreground">
                                          <span className="font-medium text-foreground">{match[1]}:</span>{" "}
                                          {match[2]}
                                        </li>
                                      );
                                    }
                                    return (
                                      <li key={itemIdx} className="text-muted-foreground">
                                        {item.replace(/^\- /, "")}
                                      </li>
                                    );
                                  })}
                                </ul>
                              );
                            }
                            return (
                              <p key={idx} className="text-xs text-muted-foreground leading-relaxed my-3">
                                {paragraph}
                              </p>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>
    </main>
  );
}
