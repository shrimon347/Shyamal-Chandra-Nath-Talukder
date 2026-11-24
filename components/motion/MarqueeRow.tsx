"use client";

/**
 * Infinite ticker row driven by Framer Motion.
 * - Drifts at `baseVelocity` (% of track per second; negative = leftwards)
 * - Speeds up with scroll velocity, flips direction with scroll direction
 *   and skews slightly while scrolling fast
 * - Pauses on hover; drifts slowly (no scroll boost) for reduced-motion users
 * The content is rendered twice and wrapped at -50% for a seamless loop.
 */
import { useRef } from "react";
import {
    m,
    useAnimationFrame,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "framer-motion";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { cn } from "@/lib/cn";

/** Speed multiplier for users who prefer reduced motion. */
const REDUCED_SPEED = 0.5;
/** Max skew (deg) while scrolling fast. */
const MAX_SKEW = 8;

/** Wrap `value` into the range [min, max). */
function wrap(min: number, max: number, value: number) {
    const range = max - min;
    return ((((value - min) % range) + range) % range) + min;
}

type MarqueeRowProps = {
    items: readonly string[];
    baseVelocity: number;
    className?: string;
    markerClassName?: string;
    /** Hide the whole row from assistive tech (e.g. a duplicate row). */
    decorative?: boolean;
};

export function MarqueeRow({ items, baseVelocity, className, markerClassName, decorative }: MarqueeRowProps) {
    const reduceMotion = useShouldReduceMotion();
    const baseX = useMotionValue(0);
    const direction = useRef(1);
    const paused = useRef(false);

    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
    const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
    // Lean into the scroll direction when scrolling fast, settle when still.
    const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [MAX_SKEW, 0, -MAX_SKEW]);

    useAnimationFrame((_, delta) => {
        if (paused.current) return;

        // Reduced motion: keep a gentle constant drift, no scroll-driven boost.
        if (reduceMotion) {
            baseX.set(baseX.get() + baseVelocity * REDUCED_SPEED * (delta / 1000));
            return;
        }

        const factor = velocityFactor.get();
        if (factor < 0) direction.current = -1;
        else if (factor > 0) direction.current = 1;

        let moveBy = direction.current * baseVelocity * (delta / 1000);
        moveBy += moveBy * Math.abs(factor);
        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div
            aria-hidden={decorative || undefined}
            onMouseEnter={() => (paused.current = true)}
            onMouseLeave={() => (paused.current = false)}
            className={cn("overflow-hidden", className)}
        >
            <m.div style={{ x, skewX: reduceMotion ? 0 : skewX }} className="flex w-max">
                {[0, 1].map((copy) => (
                    <div
                        key={copy}
                        aria-hidden={copy === 1 || undefined}
                        className="flex shrink-0 items-center gap-7 pr-7 font-display text-[22px] font-semibold tracking-[-0.01em] whitespace-nowrap"
                    >
                        {items.map((item) => (
                            <span key={item} className="flex items-center gap-7">
                                <span>{item}</span>
                                <span aria-hidden="true" className={cn("size-2.5 border", markerClassName)} />
                            </span>
                        ))}
                    </div>
                ))}
            </m.div>
        </div>
    );
}
