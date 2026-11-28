import { MainNav } from "@/components/layout/MainNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SectionLink } from "@/components/layout/SectionLink";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getContent } from "@/lib/content";

/** Sticky on phones/tablets so the menu button stays reachable; static on desktop as in the design. */
export async function SiteHeader() {
    const { site, navItems } = await getContent();

    return (
        <header className="sticky top-0 z-30 flex flex-wrap border-b border-line bg-canvas lg:static">
            <SectionLink
                hash="#top"
                className="flex flex-1 items-center gap-3 px-5 py-3.5 lg:flex-[1_1_280px] lg:border-r lg:border-line"
            >
                <span className="flex size-10 items-center justify-center bg-ink font-display text-sm font-extrabold text-accent">
                    {site.initials}
                </span>
                <span className="font-display text-lg font-bold tracking-[-0.02em]">{site.shortName}</span>
            </SectionLink>
            <MainNav items={navItems} />
            <ThemeToggle className="border-l border-line" />
            <MobileMenu items={navItems} />
        </header>
    );
}
