"use client";

/**
 * Proportional career bar. When scrolled into view the segments fill one
 * after another left → right, and each role label slides in as its segment fills.
 */
import { m, type Variants } from "framer-motion";

import { cn } from "@/lib/cn";
import type { Content } from "@/lib/content";
import { EASE_OUT, staggerContainer, viewportOnce } from "@/lib/motion";

const segment: Variants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.5, ease: "easeInOut" } },
};

const label: Variants = {
    hidden: { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.25, ease: EASE_OUT } },
};

const colorClass = { sage: "bg-sage", sageLight: "bg-sage-light", paper: "bg-paper", white: "bg-white" } as const;

export function TimelineBar({ segments, label: ariaLabel }: { segments: Content["timeline"]; label: string }) {
    return (
        <m.div
            role="img"
            aria-label={ariaLabel}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.35)}
            className="flex h-18 gap-px border border-paper/30 bg-ink"
        >
            {segments.map((item) => (
                <m.div
                    key={item.id}
                    variants={segment}
                    style={{ flex: item.months }}
                    className={cn(
                        "flex items-center overflow-hidden px-2 text-2xs font-bold whitespace-nowrap text-ink md:px-3.5 md:text-[13px]",
                        colorClass[item.color],
                    )}
                >
                    <m.span variants={label}>{item.label}</m.span>
                </m.div>
            ))}
            <m.div variants={segment} className="min-w-7 flex-6 bg-accent" />
        </m.div>
    );
}
