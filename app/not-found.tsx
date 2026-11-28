import { ArrowRight } from "lucide-react";

import { PageShell } from "@/components/layout/PageShell";
import { Providers } from "@/components/providers/Providers";
import { SectionLink } from "@/components/layout/SectionLink";

export default function NotFound() {
    return (
        // Rendered under the root layout, outside (site), so it brings the site providers itself.
        <Providers>
        <PageShell>
            <section className="flex min-h-110 flex-col justify-center gap-6 border-b border-line bg-ink px-6 py-16 text-paper md:px-12">
                <div className="font-mono text-[13px] tracking-label text-fog-muted">404 / PAGE NOT FOUND</div>
                <h1 className="font-display text-cta font-bold">This page doesn&apos;t exist.</h1>
                <SectionLink
                    hash="#top"
                    className="inline-flex min-h-14.5 items-center gap-2.5 self-start bg-accent px-6.5 font-bold text-ink transition-colors duration-200 hover:bg-accent-hover"
                >
                    Back to home
                    <ArrowRight aria-hidden="true" className="size-4.5" />
                </SectionLink>
            </section>
        </PageShell>
        </Providers>
    );
}
