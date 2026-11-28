"use client";

/**
 * Phone / tablet navigation (<1080px): the menu button plus open/close state.
 * The full-screen panel lives in its own chunk, fetched on first hover/focus
 * of the button (or on open), so it costs nothing until it is needed.
 * Scroll is locked while open; Escape closes it.
 */
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu } from "lucide-react";

import type { Content } from "@/lib/content";

const loadPanel = () => import("@/components/layout/MobileMenuPanel");
const MobileMenuPanel = dynamic(() => loadPanel().then((mod) => mod.MobileMenuPanel), { ssr: false });

const DESKTOP_QUERY = "(min-width: 67.5rem)";

export function MobileMenu({ items }: { items: Content["navItems"] }) {
    const [open, setOpen] = useState(false);
    const lenis = useLenis();

    // Lock scroll while open.
    useEffect(() => {
        if (!lenis) return;
        if (open) lenis.stop();
        else lenis.start();
    }, [lenis, open]);

    // Close on Escape, or when the viewport grows to desktop.
    useEffect(() => {
        if (!open) return;
        const desktop = window.matchMedia(DESKTOP_QUERY);
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        const onResize = () => desktop.matches && setOpen(false);
        window.addEventListener("keydown", onKey);
        desktop.addEventListener("change", onResize);
        return () => {
            window.removeEventListener("keydown", onKey);
            desktop.removeEventListener("change", onResize);
        };
    }, [open]);

    // Resume scrolling before Lenis handles the anchor click, then close.
    const navigate = () => {
        lenis?.start();
        setOpen(false);
    };

    return (
        <>
            <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onPointerEnter={loadPanel}
                onFocus={loadPanel}
                onClick={() => setOpen(true)}
                className="flex min-h-17 w-17 items-center justify-center border-l border-line bg-accent text-ink transition-colors duration-200 hover:bg-accent-hover lg:hidden"
            >
                <Menu aria-hidden="true" className="size-6" />
            </button>

            <AnimatePresence>
                {open && <MobileMenuPanel key="mobile-menu" items={items} onClose={() => setOpen(false)} onNavigate={navigate} />}
            </AnimatePresence>
        </>
    );
}
