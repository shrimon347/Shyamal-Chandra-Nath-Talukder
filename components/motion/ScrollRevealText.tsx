"use client";

/**
 * Heading whose words light up one by one as it scrolls through the viewport.
 * A `highlight` segment is treated as a single lime-boxed token.
 */
import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { cn } from "@/lib/cn";

type Segment = { text: string; highlight?: boolean };
type Token = { text: string; highlight?: boolean };

const DIM = 0.15;

function Word({
    token,
    progress,
    range,
    reduceMotion,
}: {
    token: Token;
    progress: MotionValue<number>;
    range: [number, number];
    reduceMotion: boolean;
}) {
    const opacity = useTransform(progress, range, [DIM, 1]);
    return (
        <>
            <m.span
                style={{ opacity: reduceMotion ? 1 : opacity }}
                className={cn(token.highlight && "bg-accent px-[0.12em] text-ink")}
            >
                {token.text}
            </m.span>{" "}
        </>
    );
}

export function ScrollRevealText({ segments, className }: { segments: Segment[]; className?: string }) {
    const ref = useRef<HTMLHeadingElement>(null);
    const reduceMotion = useShouldReduceMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.45"] });

    const tokens: Token[] = segments.flatMap((segment) =>
        segment.highlight
            ? [{ text: segment.text, highlight: true }]
            : segment.text.split(" ").filter(Boolean).map((text) => ({ text })),
    );
    const step = 1 / tokens.length;

    return (
        <h2 ref={ref} className={className}>
            <span className="sr-only">{segments.map((s) => s.text).join(" ")}</span>
            <span aria-hidden="true">
                {tokens.map((token, index) => (
                    <Word
                        key={index}
                        token={token}
                        progress={scrollYProgress}
                        range={[index * step, (index + 1) * step]}
                        reduceMotion={reduceMotion}
                    />
                ))}
            </span>
        </h2>
    );
}
