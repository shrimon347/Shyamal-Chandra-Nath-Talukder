"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

import { RESPECT_REDUCED_MOTION } from "@/lib/motion";

const noopSubscribe = () => () => {};

/** False during SSR and hydration, true once running in the browser. */
export function useIsClient(): boolean {
    return useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
}

/**
 * True when the visitor prefers reduced motion and the site honours it.
 *
 * Always false on the server and during hydration: the server can't know the
 * preference, and React does not patch mismatched inline styles while
 * hydrating — so switching early would leave stale server styles stuck
 * (e.g. dimmed words). The real value applies on the next render.
 */
export function useShouldReduceMotion(): boolean {
    const prefersReduced = useReducedMotion();
    const isClient = useIsClient();
    return RESPECT_REDUCED_MOTION && isClient && Boolean(prefersReduced);
}
