import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";

import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex, SectionTitle } from "@/components/ui/Section";
import { Tick } from "@/components/ui/Tick";
import { articleHref, getArticles } from "@/lib/articles";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/cn";

export async function Research() {
    const [{ site, sections }, researchArticles] = await Promise.all([getContent(), getArticles("research")]);
    const heading = sections.research;

    return (
        <Grid id="research" className="cv-auto border-b border-line">
            <SectionIndex>{heading.index}</SectionIndex>
            <SectionTitle
                caption={heading.caption}
                action={
                    <Link
                        href="/research"
                        className="inline-flex items-center gap-2 pb-1 font-mono text-xs tracking-label transition-colors hover:text-fg-muted"
                    >
                        VIEW ALL RESEARCH
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                }
            >
                {heading.title}
            </SectionTitle>

            <Cell span={7} className="flex flex-col">
                {researchArticles.map((item) => (
                    <Link
                        key={item.slug}
                        href={articleHref(item)}
                        className={cn(
                            "group relative isolate flex justify-between gap-3 overflow-hidden border-b border-line px-6 py-6.5",
                            "transition-colors duration-500 last:border-b-0 hover:text-paper",
                            // ink fill sweeps in from the left, exits to the right
                            "before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:bg-ink",
                            "before:transition-transform before:duration-500 before:ease-out hover:before:origin-left hover:before:scale-x-100",
                        )}
                    >
                        <div>
                            <div className="font-mono text-2xs text-fg-muted transition-colors duration-500 group-hover:text-fog-muted">
                                {item.meta}
                            </div>
                            <div className="font-display text-[22px] font-semibold">
                                {item.title}
                            </div>
                        </div>
                        <ArrowUpRight
                            aria-hidden="true"
                            className="size-5 shrink-0 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        />
                    </Link>
                ))}
            </Cell>

            <Cell
                span={5}
                tone="accent"
                className="relative flex min-h-80 flex-col justify-between gap-6 p-6 md:p-10"
            >
                <Tick className="-top-1.5 -left-1.5" />
                <Quote aria-hidden="true" className="size-10" strokeWidth={2.25} />
                <p className="font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.02em]">
                    {site.quoteText}
                </p>
                <div className="font-mono text-xs">
                    {site.quoteAuthor}
                </div>
            </Cell>
        </Grid>
    );
}
