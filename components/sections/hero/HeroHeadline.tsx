"use client";

/**
 * Hero headline: letters rise in one by one, then the lime highlight
 * wipes left → right behind the highlighted words (revealing the ink text).
 * Inherits its start from the hero's RevealGroup, so it waits for the preloader.
 */
import { m, type Variants } from "framer-motion";

import { SplitPieces } from "@/components/motion/SplitText";
import { EASE_OUT, staggerContainer } from "@/lib/motion";

const highlight: Variants = {
    hidden: { backgroundSize: "0% 100%" },
    show: {
        backgroundSize: "100% 100%",
        transition: { duration: 0.8, ease: EASE_OUT, staggerChildren: 0.025 },
    },
};

export function HeroHeadline({ line1, line2, highlight: words }: { line1: string; line2: string; highlight: string }) {
    return (
        <m.h1 variants={staggerContainer(0.022)} className="font-display text-hero leading-[1.12] tracking-[.02em] font-bold">
            <span className="sr-only">{`${line1} ${line2} ${words}`}</span>
            <span aria-hidden="true">
                <SplitPieces text={line1} />
                <br />
                <SplitPieces text={line2} />{" "}
                <m.span
                    variants={highlight}
                    className="bg-linear-to-r from-accent to-accent bg-no-repeat px-[0.14em] text-ink box-decoration-clone"
                >
                    <SplitPieces text={words} />
                </m.span>
            </span>
        </m.h1>
    );
}
