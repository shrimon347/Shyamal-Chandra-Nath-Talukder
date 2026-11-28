"use client";

/**
 * Oversized footer wordmark. It rises into place as the page reaches the
 * bottom (scroll-linked), and its letters spring up one by one when first seen.
 */
import { useRef } from "react";
import { m, useScroll, useTransform, type Variants } from "framer-motion";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { staggerContainer } from "@/lib/motion";


const letter: Variants = {
    hidden: { y: "100%", opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 320, damping: 18 } },
};

export function Wordmark({ word }: { word: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useShouldReduceMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
    const y = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className="overflow-hidden border-t border-line-inverse px-5 pt-7 font-display text-wordmark font-extrabold whitespace-nowrap"
        >
            <m.div
                style={{ y: reduceMotion ? 0 : y }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer(0.05)}
            >
                {Array.from(word).map((char, index) => (
                    <m.span key={index} variants={letter} className="inline-block">
                        {char}
                    </m.span>
                ))}
                <m.span variants={letter} className="inline-block text-accent">
                    .
                </m.span>
            </m.div>
        </div>
    );
}
