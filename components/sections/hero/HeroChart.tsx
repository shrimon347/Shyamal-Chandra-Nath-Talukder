"use client";

/**
 * Background grid + rising trend line. The line wipes in left → right with
 * its parent cell. A clip-path wipe is used (not `pathLength`) because the
 * SVG is stretched with a non-scaling stroke, which breaks dash-based drawing.
 */
import { m } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";

const svgClass = "pointer-events-none absolute right-0 bottom-0 left-0 h-[24%] w-full";

export function HeroChart() {
    return (
        <>
            <svg aria-hidden="true" viewBox="0 0 600 300" preserveAspectRatio="none" className={svgClass}>
                <path
                    d="M0 60H600M0 120H600M0 180H600M0 240H600M100 0V300M200 0V300M300 0V300M400 0V300M500 0V300"
                    className="stroke-paper/7"
                />
            </svg>
            <m.svg
                aria-hidden="true"
                viewBox="0 0 600 300"
                preserveAspectRatio="none"
                className={svgClass}
                variants={{
                    hidden: { clipPath: "inset(0 100% 0 0)" },
                    show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.8, delay: 0.5, ease: EASE_OUT } },
                }}
            >
                <path
                    d="M0 260 L60 248 L120 252 L180 226 L240 232 L300 198 L360 206 L420 160 L480 168 L540 118 L600 96"
                    fill="none"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-accent"
                />
            </m.svg>
        </>
    );
}
