"use client";

/**
 * A single grid cell. Handles column span, surface tone, the "invert on
 * hover" behaviour of interactive cards, and optional 3D tilt / hover lift.
 */
import { m, useSpring, type MotionProps, type MotionStyle } from "framer-motion";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";

const spans = {
    3: "col-span-12 md:col-span-6 lg:col-span-3",
    4: "col-span-12 md:col-span-6 lg:col-span-4",
    5: "col-span-12 lg:col-span-5",
    6: "col-span-12 md:col-span-6",
    7: "col-span-12 lg:col-span-7",
    8: "col-span-12 lg:col-span-8",
    12: "col-span-12",
} as const;

const tones = {
    paper: "bg-canvas",
    mist: "bg-mist",
    white: "bg-raised",
    ink: "bg-ink text-paper",
    accent: "bg-accent text-ink",
    /** Shows hairlines through a nested gap grid. */
    line: "bg-line",
} as const;

/** Max tilt in degrees for `tilt` cells. */
const MAX_TILT = 6;
const tiltSpring = { stiffness: 250, damping: 20 };

/**
 * Perspective only while the cell is actually moved. A permanent `perspective()`
 * puts the cell on its own GPU layer, whose pixel rounding can cover the 1px
 * hairline beside it; at rest the cell now has no transform at all.
 */
const tiltTransform: MotionProps["transformTemplate"] = (_, generated) =>
    generated ? `perspective(1000px) ${generated}` : "none";

type CellProps = {
    as?: "div" | "article";
    span?: keyof typeof spans;
    tone?: keyof typeof tones;
    /** Spans two rows from the `lg` breakpoint. */
    tall?: boolean;
    interactive?: boolean;
    /** Tilt in 3D toward the mouse. */
    tilt?: boolean;
    /** Lift up on hover. */
    lift?: boolean;
    className?: string;
    children?: React.ReactNode;
};

type CellBaseProps = Omit<CellProps, "tilt"> & {
    style?: MotionStyle;
    transformTemplate?: MotionProps["transformTemplate"];
    onPointerMove?: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerLeave?: () => void;
};

function CellBase({
    as = "div",
    span = 12,
    tone = "paper",
    tall,
    interactive,
    lift,
    className,
    children,
    ...motionProps
}: CellBaseProps) {
    const Tag = as === "article" ? m.article : m.div;
    const raised = lift || motionProps.style;

    return (
        <Tag
            {...motionProps}
            variants={fadeUp}
            whileHover={lift ? { y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } } : undefined}
            className={cn(
                spans[span],
                tones[tone],
                tall && "lg:row-span-2",
                interactive && "transition-colors duration-250 hover:bg-ink hover:text-paper",
                (interactive || raised) && "group/cell",
                raised && "relative hover:z-10",
                className,
            )}
        >
            {children}
        </Tag>
    );
}

function TiltCell(props: Omit<CellProps, "tilt">) {
    const reduceMotion = useShouldReduceMotion();
    const rotateX = useSpring(0, tiltSpring);
    const rotateY = useSpring(0, tiltSpring);

    const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
        if (reduceMotion || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rotateY.set(px * MAX_TILT * 2);
        rotateX.set(-py * MAX_TILT * 2);
    };

    const onPointerLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
    };

    return (
        <CellBase
            {...props}
            style={{ rotateX, rotateY }}
            transformTemplate={tiltTransform}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
        />
    );
}

export function Cell({ tilt, ...props }: CellProps) {
    return tilt ? <TiltCell {...props} /> : <CellBase {...props} />;
}
