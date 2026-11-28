/**
 * Desktop navigation (≥1080px). Each link draws a bottom border that
 * grows left → right on hover/focus and exits to the right on leave.
 */
import { ArrowUpRight } from "lucide-react";

import { SectionLink } from "@/components/layout/SectionLink";
import { cn } from "@/lib/cn";
import type { Content } from "@/lib/content";

const linkBase = cn(
    "relative flex min-h-17 flex-auto items-center justify-center transition-colors duration-200 focus-visible:outline-none",
    // sliding underline
    "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-right after:scale-x-0",
    "after:transition-transform after:duration-300 after:ease-out",
    "hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100",
);

export function MainNav({ items }: { items: Content["navItems"] }) {
    return (
        <nav
            aria-label="Main"
            className="hidden flex-[999_1_560px] flex-wrap font-mono text-[13px] tracking-nav lg:flex"
        >
            {items.map((item) => (
                <SectionLink
                    key={item.href}
                    hash={item.href}
                    className={cn(linkBase, "border-r border-line px-4 after:bg-fg hover:bg-canvas-hover")}
                >
                    {item.label}
                </SectionLink>
            ))}
            {/* Contact is the footer of every page, so a plain anchor always works. */}
            <a href="#contact" className={cn(linkBase, "gap-2 bg-accent px-6 font-medium text-ink after:bg-ink hover:bg-accent-hover")}>
                LET&apos;S TALK
                <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
        </nav>
    );
}
