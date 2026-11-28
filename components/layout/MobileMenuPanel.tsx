"use client";

/**
 * Full-screen phone/tablet menu panel. Loaded on demand by `MobileMenu`
 * (its own JS chunk), so desktop visitors never download it.
 */
import { m } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import { SectionLink } from "@/components/layout/SectionLink";
import { Tick } from "@/components/ui/Tick";
import type { Content } from "@/lib/content";
import { EASE_IN_OUT, EASE_OUT, staggerContainer } from "@/lib/motion";

type MobileMenuPanelProps = {
    items: Content["navItems"];
    /** Close the menu (used by the ✕ button). */
    onClose: () => void;
    /** Resume scrolling and close (used by links, so the anchor scroll works). */
    onNavigate: () => void;
};

export function MobileMenuPanel({ items, onClose, onNavigate }: MobileMenuPanelProps) {
    return (
        <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE_IN_OUT }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-paper lg:hidden"
        >
            <div className="flex items-stretch border-b border-line-inverse">
                <div className="flex flex-1 items-center px-5 font-mono text-xs tracking-label text-fog-muted">MENU</div>
                <button
                    type="button"
                    aria-label="Close menu"
                    autoFocus
                    onClick={onClose}
                    className="flex min-h-17 w-17 items-center justify-center border-l border-line-inverse bg-accent text-ink transition-colors duration-200 hover:bg-accent-hover"
                >
                    <X aria-hidden="true" className="size-6" />
                </button>
            </div>

            <nav aria-label="Mobile" className="relative flex-1">
                <Tick accent className="top-4 right-4" />
                <m.ul initial="hidden" animate="show" variants={staggerContainer(0.06, 0.25)}>
                    {items.map((item) => {
                        // Labels look like "01/ABOUT"; one without a slash shows as the name only.
                        const [index, label] = item.label.includes("/") ? item.label.split("/", 2) : ["", item.label];
                        return (
                            <m.li
                                key={item.href}
                                variants={{
                                    hidden: { opacity: 0, y: 24 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
                                }}
                                className="border-b border-line-inverse"
                            >
                                <SectionLink
                                    hash={item.href}
                                    onClick={onNavigate}
                                    className="group flex items-baseline gap-4 px-5 py-4 transition-colors duration-200 hover:bg-paper/5 md:px-8 md:py-5"
                                >
                                    <span className="font-mono text-xs text-accent">{index}</span>
                                    <span className="font-display text-[clamp(32px,7vw,52px)] leading-none font-bold tracking-[-0.04em] capitalize">
                                        {label.toLowerCase()}
                                    </span>
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="ml-auto size-6 self-center text-fog-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </SectionLink>
                            </m.li>
                        );
                    })}
                </m.ul>
            </nav>

            <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.6 } }}
                className="flex flex-col gap-5 border-t border-line-inverse px-5 py-6 md:px-8"
            >
                <a
                    href="#contact"
                    onClick={onNavigate}
                    className="inline-flex min-h-14.5 items-center justify-center gap-2.5 bg-accent px-6.5 font-bold text-ink transition-colors duration-200 hover:bg-accent-hover"
                >
                    Let&apos;s talk
                    <ArrowUpRight aria-hidden="true" className="size-4.5" />
                </a>
                <div className="flex flex-wrap justify-between gap-2 font-mono text-2xs tracking-label text-fog-muted">
                    <span>DHAKA, BANGLADESH</span>
                    <span>ECONOMIST · IIFC</span>
                </div>
            </m.div>
        </m.div>
    );
}
