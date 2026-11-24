"use client";

/** Thin lime bar pinned to the top of the viewport that fills as the page scrolls. */
import { m, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

    return (
        <m.div
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none fixed inset-x-0 top-0 z-35 h-0.75 origin-left bg-accent"
        />
    );
}
