"use client";

/**
 * Letter-by-letter or word-by-word text reveal.
 *
 * `SplitText` renders the element (h1/h2/p…) and staggers its pieces. It
 * inherits "show" from a motion parent (e.g. a grid `Cell`) by default, or
 * starts on its own with `trigger="view"`. Screen readers get the plain text.
 * `SplitPieces` renders only the animated pieces, for custom compositions.
 */
import { Fragment } from "react";
import { m } from "framer-motion";

import { staggerContainer, textPiece, viewportOnce } from "@/lib/motion";

type SplitBy = "char" | "word";

export function SplitPieces({ text, by = "char" }: { text: string; by?: SplitBy }) {
    const words = text.split(" ");
    return words.map((word, wordIndex) => (
        <Fragment key={wordIndex}>
            {/* keep each word on one line so letters never wrap mid-word */}
            <span className="inline-block whitespace-nowrap">
                {by === "word" ? (
                    <m.span className="inline-block" variants={textPiece}>
                        {word}
                    </m.span>
                ) : (
                    Array.from(word).map((char, charIndex) => (
                        <m.span key={charIndex} className="inline-block" variants={textPiece}>
                            {char}
                        </m.span>
                    ))
                )}
            </span>
            {wordIndex < words.length - 1 && " "}
        </Fragment>
    ));
}

const tags = { h1: m.h1, h2: m.h2, h3: m.h3, p: m.p, span: m.span } as const;

type SplitTextProps = {
    text: string;
    as?: keyof typeof tags;
    by?: SplitBy;
    stagger?: number;
    delay?: number;
    trigger?: "inherit" | "view";
    className?: string;
};

export function SplitText({
    text,
    as = "span",
    by = "word",
    stagger = by === "char" ? 0.025 : 0.06,
    delay = 0,
    trigger = "inherit",
    className,
}: SplitTextProps) {
    const Tag = tags[as];
    const triggerProps = trigger === "view" ? { initial: "hidden", whileInView: "show", viewport: viewportOnce } : {};

    return (
        <Tag {...triggerProps} variants={staggerContainer(stagger, delay)} className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                <SplitPieces text={text} by={by} />
            </span>
        </Tag>
    );
}
