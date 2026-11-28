"use client";

/**
 * App-wide client providers:
 * - Lenis smooth scrolling (also smooths in-page anchor links like `#about`)
 * - Framer Motion with lazy-loaded DOM features and reduced-motion support
 * - The SCNT preloader, which gates the intro animations
 * - The scroll progress bar (client-only, loaded in its own chunk)
 */
import { useMemo } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import type { LenisOptions } from "lenis";

import { useShouldReduceMotion } from "@/components/motion/useShouldReduceMotion";
import { IntroProvider } from "@/components/providers/IntroProvider";
import { Preloader } from "@/components/providers/Preloader";
import { RESPECT_REDUCED_MOTION } from "@/lib/motion";

const ScrollProgress = dynamic(
    () => import("@/components/motion/ScrollProgress").then((mod) => mod.ScrollProgress),
    { ssr: false },
);

export function Providers({ children }: { children: React.ReactNode }) {
    const reduceMotion = useShouldReduceMotion();
    const isAdmin = usePathname().startsWith("/admin");

    const lenisOptions = useMemo<LenisOptions>(
        () => ({
            autoRaf: true,
            anchors: true,
            lerp: 0.1,
            smoothWheel: !reduceMotion,
        }),
        [reduceMotion],
    );

    // The admin panel needs none of the site's motion: no preloader, smooth scroll or progress bar.
    if (isAdmin) return children;

    return (
        <ReactLenis root options={lenisOptions}>
            <LazyMotion features={domAnimation} strict>
                <MotionConfig reducedMotion={RESPECT_REDUCED_MOTION ? "user" : "never"}>
                    <IntroProvider>
                        <Preloader />
                        <ScrollProgress />
                        {children}
                    </IntroProvider>
                </MotionConfig>
            </LazyMotion>
        </ReactLenis>
    );
}
