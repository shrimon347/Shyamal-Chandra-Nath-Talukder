"use client";

/**
 * Scroll-scrubbed parallax: moves its content by up to `distance` px
 * (positive = down / lags behind, negative = up / runs ahead) while the
 * element scrolls from the top of the viewport out of view.
 */
import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";

export function Parallax({
    distance = 60,
    className,
    children,
}: {
    distance?: number;
    className?: string;
    children: React.ReactNode;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useShouldReduceMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, distance]);

    return (
        <m.div ref={ref} style={{ y: reduceMotion ? 0 : y }} className={className}>
            {children}
        </m.div>
    );
}
