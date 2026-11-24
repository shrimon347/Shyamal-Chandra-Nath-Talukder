/**
 * Shared frame for every page: top strip, bordered 1280px column with the
 * header, the page content, and the contact section as footer.
 */
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TopStrip } from "@/components/layout/TopStrip";
import { Contact } from "@/components/sections/contact/Contact";

export function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <>
            <TopStrip />
            <main className="mx-auto max-w-7xl border-x border-line">
                <SiteHeader />
                {children}
            </main>
            <Contact />
        </>
    );
}
