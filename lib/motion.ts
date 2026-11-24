/**
 * Shared Framer Motion presets so every section animates with the same rhythm.
 */
import type { Transition, Variants } from "framer-motion";

/**
 * Honour the OS "reduce motion" setting. When true, visitors who turned
 * animations off get fades only (no movement, parallax, tilt or skew).
 * Set to false to preview every effect on a machine with animations off.
 */
export const RESPECT_REDUCED_MOTION = true;

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

export const baseTransition: Transition = { duration: 0.7, ease: EASE_OUT };

/** Trigger once, slightly before the element is fully on screen. */
export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" } as const;

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: baseTransition },
};

export const slideLeft: Variants = {
    hidden: { opacity: 0, x: -32 },
    show: { opacity: 1, x: 0, transition: baseTransition },
};

/** A single letter or word in a split-text reveal. */
export const textPiece: Variants = {
    hidden: { opacity: 0, y: "0.45em" },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

export function staggerContainer(stagger = 0.08, delayChildren = 0): Variants {
    return {
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren } },
    };
}
