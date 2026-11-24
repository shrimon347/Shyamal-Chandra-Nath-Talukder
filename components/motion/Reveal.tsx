"use client";

/**
 * Generic reveal primitives.
 *
 * `RevealGroup` staggers its `Reveal` children. By default both inherit the
 * animation state from the nearest motion parent (e.g. a grid `Cell`);
 * pass `trigger="view"` or `trigger="load"` to start a group on its own.
 */
import { m } from "framer-motion";

import { fadeIn, fadeUp, slideLeft, staggerContainer, viewportOnce } from "@/lib/motion";

const presets = { fadeUp, fadeIn, slideLeft } as const;

const tags = {
    div: m.div,
    p: m.p,
    h1: m.h1,
    h2: m.h2,
    span: m.span,
} as const;

type Trigger = "inherit" | "view" | "load";

function triggerProps(trigger: Trigger) {
    if (trigger === "view") return { initial: "hidden", whileInView: "show", viewport: viewportOnce };
    if (trigger === "load") return { initial: "hidden", animate: "show" };
    return {};
}

type RevealGroupProps = {
    trigger?: Trigger;
    stagger?: number;
    delay?: number;
    className?: string;
    children: React.ReactNode;
};

export function RevealGroup({ trigger = "inherit", stagger = 0.1, delay = 0, className, children }: RevealGroupProps) {
    return (
        <m.div {...triggerProps(trigger)} variants={staggerContainer(stagger, delay)} className={className}>
            {children}
        </m.div>
    );
}

type RevealProps = {
    as?: keyof typeof tags;
    variant?: keyof typeof presets;
    className?: string;
    children: React.ReactNode;
};

export function Reveal({ as = "div", variant = "fadeUp", className, children }: RevealProps) {
    const Tag = tags[as];
    return (
        <Tag variants={presets[variant]} className={className}>
            {children}
        </Tag>
    );
}
