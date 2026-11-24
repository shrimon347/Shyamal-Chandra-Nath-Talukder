"use client";

/**
 * Full-screen "SCNT" loader. It is rendered on the server so it covers the
 * first paint, waits for fonts + page load (and a minimum duration), then
 * slides away and signals the intro animations to start.
 */
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useLenis } from "lenis/react";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { useIntro } from "@/components/providers/IntroProvider";
import { Tick } from "@/components/ui/Tick";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

const LETTERS = ["S", "C", "N", "T"] as const;
const MIN_DURATION_MS = 1600;

function pageLoaded(): Promise<void> {
    if (document.readyState === "complete") return Promise.resolve();
    return new Promise((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
}

export function Preloader() {
    const { markReady } = useIntro();
    const lenis = useLenis();
    const reduceMotion = useShouldReduceMotion();
    const [visible, setVisible] = useState(true);
    const minDuration = reduceMotion ? 300 : MIN_DURATION_MS;

    // Hide once fonts, page assets and the minimum display time are all done.
    useEffect(() => {
        let cancelled = false;
        const minDelay = new Promise((resolve) => setTimeout(resolve, minDuration));

        Promise.all([minDelay, document.fonts.ready, pageLoaded()]).then(() => {
            if (cancelled) return;
            setVisible(false);
            markReady();
        });

        return () => {
            cancelled = true;
        };
    }, [markReady, minDuration]);

    // Lock smooth scroll while the loader is on screen.
    useEffect(() => {
        if (!lenis) return;
        if (visible) lenis.stop();
        else lenis.start();
    }, [lenis, visible]);

    return (
        <AnimatePresence>
            {visible && (
                <m.div
                    key="preloader"
                    role="status"
                    aria-label="Loading"
                    exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE_IN_OUT } }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-ink text-paper"
                >
                    <Tick accent className="top-4 left-4" />
                    <Tick accent className="top-4 right-4" />
                    <Tick accent className="bottom-4 left-4" />
                    <Tick accent className="right-4 bottom-4" />

                    <div
                        aria-hidden="true"
                        className="flex font-display text-[clamp(88px,16vw,200px)] leading-[0.9] font-extrabold tracking-display text-accent"
                    >
                        {LETTERS.map((letter, index) => (
                            <span key={letter} className="overflow-hidden">
                                <m.span
                                    className="block"
                                    initial={{ y: "100%" }}
                                    animate={{ y: "0%" }}
                                    transition={{ duration: 0.8, delay: 0.1 + index * 0.08, ease: EASE_OUT }}
                                >
                                    {letter}
                                </m.span>
                            </span>
                        ))}
                    </div>

                    <m.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="font-mono text-xs tracking-label text-fog-muted"
                    >
                        SHYAMAL CHANDRA NATH TALUKDER — ECONOMIST
                    </m.p>

                    <div className="absolute inset-x-0 bottom-0 h-1 bg-paper/10">
                        <m.div
                            className="h-full origin-left bg-accent"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: minDuration / 1000, ease: EASE_OUT }}
                        />
                    </div>
                </m.div>
            )}
        </AnimatePresence>
    );
}
