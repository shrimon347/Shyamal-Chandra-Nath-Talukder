"use client";

/**
 * 12-column hairline grid. The 1px gap shows the `line` colour through,
 * which draws the rules between cells. Children `Cell`s stagger in.
 */
import { m } from "framer-motion";

import { useIntro } from "@/components/providers/IntroProvider";
import { cn } from "@/lib/cn";
import { staggerContainer, viewportOnce } from "@/lib/motion";

type GridProps = {
    as?: "section" | "div";
    id?: string;
    "aria-label"?: string;
    className?: string;
    /** Animate once the preloader finishes instead of when scrolled into view. */
    intro?: boolean;
    stagger?: number;
    delay?: number;
    children: React.ReactNode;
};

export function Grid({ as = "section", intro = false, stagger = 0.08, delay = 0, className, children, ...rest }: GridProps) {
    const { ready } = useIntro();
    const Tag = as === "section" ? m.section : m.div;
    const trigger = intro
        ? { animate: ready ? "show" : "hidden" }
        : { whileInView: "show", viewport: viewportOnce };

    return (
        <Tag
            {...rest}
            {...trigger}
            initial="hidden"
            variants={staggerContainer(stagger, delay)}
            className={cn("grid grid-cols-12 gap-px bg-line", className)}
        >
            {children}
        </Tag>
    );
}
