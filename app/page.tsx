"use client";

/**
 * Screen 0 - Hero/Landing
 *
 * Full viewport landing page with headline, subhead, and two CTAs:
 * - "Open OS" (primary) navigates to Screen 1 (Home)
 * - "Read the Framework" (secondary) links to documentation
 *
 * Features:
 * - Full viewport height layout
 * - Centered content with responsive typography
 * - Subtle gradient background treatment
 */
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { useNavigation } from "@/contexts/NavigationContext";
import { Button } from "@/components/ui/button";
import { fadeVariants, slideUpVariants, transitions } from "@/lib/motion";

export default function HeroPage() {
  const { goToScreen } = useNavigation();

  const handleOpenOS = () => {
    goToScreen(1);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(107, 62, 82, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(249, 115, 22, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(15, 5, 32, 0.03) 0%, transparent 70%)
          `,
        }}
      />

      {/* Content container */}
      <div className="max-w-2xl w-full px-6 text-center">
        {/* Studio Sen Logo */}
        <motion.div
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...transitions.smooth, delay: 0 }}
          className="flex justify-center mb-8"
        >
          <img
            src="/studio-sen-logo.svg"
            alt="Studio Sen"
            className="h-12 w-auto opacity-80"
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={slideUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...transitions.smooth, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-foreground mb-6"
        >
          Your brand,{" "}
          <span className="text-primary">systematized</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...transitions.smooth, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground font-light mb-12 max-w-lg mx-auto leading-relaxed"
        >
          One source of truth. Three connected apps.{" "}
          Every change propagates automatically.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...transitions.smooth, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA */}
          <Button
            size="lg"
            onClick={handleOpenOS}
            className="min-w-[160px] group"
          >
            Open OS
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>

          {/* Secondary CTA */}
          <Button
            variant="outline"
            size="lg"
            asChild
            className="min-w-[160px]"
          >
            <a href="#framework" role="link" aria-label="Read the Framework">
              <BookOpen className="w-4 h-4 mr-2" />
              Read the Framework
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Bottom hint */}
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        transition={{ ...transitions.smooth, delay: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <p className="text-xs text-muted-foreground/60">
          Swipe right or press{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono">
            &rarr;
          </kbd>{" "}
          to navigate
        </p>
      </motion.div>
    </main>
  );
}
