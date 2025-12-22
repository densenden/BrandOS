/**
 * Framer Motion Spring Configurations
 *
 * Centralized spring physics configurations for consistent animations
 * across the BrandOS application.
 */
import { type Transition, type Variants } from "framer-motion";

/**
 * Spring configurations for different animation contexts
 */
export const springs = {
  /** For buttons, toggles, and preview cards - quick and responsive */
  snappy: { type: "spring" as const, stiffness: 400, damping: 30 },

  /** For modals, sidebar, and screen transitions - smooth and deliberate */
  smooth: { type: "spring" as const, stiffness: 280, damping: 60 },

  /** For page transitions - gentle and elegant */
  gentle: { type: "spring" as const, stiffness: 120, damping: 14 },
} as const;

/**
 * Pre-built transition presets
 */
export const transitions: Record<string, Transition> = {
  snappy: springs.snappy,
  smooth: springs.smooth,
  gentle: springs.gentle,

  /** Instant feedback for button presses */
  instant: { duration: 0.1, ease: [0.25, 0.46, 0.45, 0.94] },

  /** Fast transitions for hover states */
  fast: { duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] },

  /** Normal transitions for most UI changes */
  normal: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] },
};

/**
 * Reusable motion variants for common animation patterns
 */

/** Fade in/out */
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

/** Slide up with fade */
export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

/** Slide down with fade */
export const slideDownVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
};

/** Scale in/out for modals and popups */
export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

/** Screen transition variants */
export const screenVariants: Variants = {
  active: {
    scale: 1.02,
    opacity: 1,
    zIndex: 10,
    transition: springs.smooth,
  },
  adjacent: {
    scale: 0.98,
    opacity: 0.7,
    zIndex: 5,
    transition: springs.smooth,
  },
  far: {
    scale: 0.95,
    opacity: 0.5,
    zIndex: 1,
    transition: springs.smooth,
  },
};

/** Button press animation */
export const buttonPressVariants: Variants = {
  rest: { scale: 1 },
  pressed: { scale: 0.97 },
};

/** Dock icon active animation */
export const dockIconVariants: Variants = {
  inactive: { scale: 1 },
  active: { scale: 1.1 },
};

/** Preview card appearance */
export const previewCardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 400, damping: 25 },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 5,
    transition: { duration: 0.15 },
  },
};

/** Card hover lift */
export const cardHoverVariants: Variants = {
  rest: { y: 0 },
  hover: { y: -2 },
};

/** Stagger children animation */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springs.snappy,
  },
};
