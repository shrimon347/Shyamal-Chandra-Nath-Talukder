"use client";

/** Pulls its child toward the mouse cursor and springs back on leave (mouse only). */
import { useRef } from "react";
import { m, useSpring } from "framer-motion";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { cn } from "@/lib/cn";

const spring = { stiffness: 220, damping: 15, mass: 0.4 };

export function Magnetic({
    strength = 0.3,
    className,
    children,
}: {
    /** 0–1: how far the element follows the cursor. */
    strength?: number;
    className?: string;
    children: React.ReactNode;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useShouldReduceMotion();
    const x = useSpring(0, spring);
    const y = useSpring(0, spring);

    const onPointerMove = (e: React.PointerEvent) => {
        if (reduceMotion || e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
    };

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <m.div
            ref={ref}
            style={{ x, y }}
            onPointerMove={onPointerMove}
            onPointerLeave={reset}
            className={cn("inline-flex", className)}
        >
            {children}
        </m.div>
    );
}
