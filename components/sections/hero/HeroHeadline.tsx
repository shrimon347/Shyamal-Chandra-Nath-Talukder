"use client";

/**
 * Hero headline: letters rise in one by one, then the lime highlight
 * wipes left → right behind "policy reform." (revealing the ink text).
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

export function HeroHeadline() {
    return (
        <m.h1 variants={staggerContainer(0.022)} className="font-display text-hero leading-[1.12] tracking-[.02em] font-bold">
            <span className="sr-only">Modeling the economy. Shaping policy reform.</span>
            <span aria-hidden="true">
                <SplitPieces text="Modeling the economy." />
                <br />
                <SplitPieces text="Shaping" />{" "}
                <m.span
                    variants={highlight}
                    className="bg-linear-to-r from-accent to-accent bg-no-repeat px-[0.14em] text-ink box-decoration-clone"
                >
                    <SplitPieces text="policy reform." />
                </m.span>
            </span>
        </m.h1>
    );
}
