"use client";

/**
 * Day / night switch. Visitors start on their system theme; each click flips
 * to the opposite of what is shown and remembers the choice.
 *
 * The new theme is revealed by a circle expanding from the button
 * (View Transitions API). It plays even with "reduce motion" on, because it is
 * a single, click-triggered transition; browsers without the API switch instantly.
 */
import { AnimatePresence, m } from "framer-motion";
import { Moon, Sun } from "lucide-react";

import { useIsClient } from "@/components/motion/useShouldReduceMotion";
import { useTheme } from "@/components/theme/useTheme";
import { cn } from "@/lib/cn";
import { EASE_IN_OUT } from "@/lib/motion";

const REVEAL_MS = 700;

type ViewTransitionDocument = Document & {
    startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

export function ThemeToggle({ className }: { className?: string }) {
    const { resolvedTheme, setTheme } = useTheme();
    const isClient = useIsClient();

    const next = resolvedTheme === "dark" ? "light" : "dark";
    // Show what a click will switch to: moon by day, sun by night.
    const Icon = next === "dark" ? Moon : Sun;
    const label = next === "dark" ? "Switch to night mode" : "Switch to day mode";

    const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        const doc = document as ViewTransitionDocument;
        if (!doc.startViewTransition) {
            setTheme(next);
            return;
        }

        // Circle grows from the button's centre until it covers the far corner.
        const rect = e.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

        doc.startViewTransition(() => setTheme(next)).ready.then(() => {
            document.documentElement.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                {
                    duration: REVEAL_MS,
                    easing: `cubic-bezier(${EASE_IN_OUT.join(",")})`,
                    pseudoElement: "::view-transition-new(root)",
                },
            );
        });
    };

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className={cn(
                "relative flex min-h-17 w-17 shrink-0 items-center justify-center overflow-hidden transition-colors duration-200 hover:bg-canvas-hover",
                className,
            )}
        >
            {/* the icon depends on the theme, which is only known on the client */}
            <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                    key={isClient ? next : "placeholder"}
                    initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    transition={{ duration: 0.35, ease: EASE_IN_OUT }}
                    className="flex"
                >
                    <Icon aria-hidden="true" className={cn("size-5", !isClient && "opacity-0")} />
                </m.span>
            </AnimatePresence>
        </button>
    );
}
