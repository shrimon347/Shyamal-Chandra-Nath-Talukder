"use client";

/**
 * Counts from 0 to `value` once it scrolls into view.
 * Screen readers get the final value straight away.
 */
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { useIntro } from "@/components/providers/IntroProvider";
import { EASE_OUT } from "@/lib/motion";

type CountUpProps = {
    value: number;
    /** Zero-pad to this many digits, e.g. 5 → "05". */
    pad?: number;
    duration?: number;
    delay?: number;
};

const format = (n: number, pad: number) =>
    String(Math.round(n)).padStart(pad, "0");

export function CountUp({
    value,
    pad = 1,
    duration = 1.4,
    delay = 0,
}: CountUpProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const reduceMotion = useShouldReduceMotion();
    const { ready } = useIntro();

    useEffect(() => {
        const node = ref.current;
        if (!node || !inView || !ready) return;

        if (reduceMotion) {
            node.textContent = format(value, pad);
            return;
        }

        const controls = animate(0, value, {
            duration,
            delay,
            ease: EASE_OUT,
            onUpdate: (latest) => {
                node.textContent = format(latest, pad);
            },
        });
        return () => controls.stop();
    }, [inView, ready, reduceMotion, value, pad, duration, delay]);

    return (
        <>
            <span className="sr-only">{format(value, pad)}</span>
            <span ref={ref} aria-hidden="true">
                {format(0, pad)}
            </span>
        </>
    );
}
