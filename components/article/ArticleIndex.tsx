import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex } from "@/components/ui/Section";
import { Tick } from "@/components/ui/Tick";
import {
    articleHref,
    articleKinds,
    getArticles,
    type ArticleKind,
} from "@/lib/articles";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/cn";
import { hoverMuted } from "@/lib/styles";

const collectionCopy = {
    research: {
        eyebrow: "RESEARCH & PUBLICATIONS",
        title: "Research grounded in evidence.",
        description:
            "Studies, theses and policy work on economics, trade and investment.",
        collectionLabel: "RESEARCH ITEMS",
        actionLabel: "READ RESEARCH",
    },
    blog: {
        eyebrow: "ECONOMICS & POLICY",
        title: "Notes on economics & policy.",
        description:
            "Writing on the evidence, ideas and reforms shaping economic policy.",
        collectionLabel: "PUBLISHED POSTS",
        actionLabel: "READ POST",
    },
} as const satisfies Record<
    ArticleKind,
    {
        eyebrow: string;
        title: string;
        description: string;
        collectionLabel: string;
        actionLabel: string;
    }
>;

export async function ArticleIndex({ kind }: { kind: ArticleKind }) {
    const [{ sections }, articles] = await Promise.all([getContent(), getArticles(kind)]);
    const index = sections[kind].index;
    const copy = collectionCopy[kind];
    const config = articleKinds[kind];

    return (
        <>
            <Grid intro aria-label={copy.eyebrow} className="border-b border-line">
                <Cell span={4} className="px-6 py-5 font-mono text-[13px] tracking-label">
                    {copy.eyebrow}
                </Cell>
                <Cell span={8} className="px-6 py-5 font-mono text-[13px] tracking-label text-fg-muted">
                    {index} / {String(articles.length).padStart(2, "0")} ITEMS
                </Cell>

                <Cell
                    span={8}
                    tone="ink"
                    className="relative flex min-h-100 flex-col justify-between gap-10 overflow-hidden px-6 py-12 md:px-12"
                >
                    <Tick accent className="top-4 left-4" />
                    <Tick accent className="top-4 right-4" />
                    <div className="font-mono text-[13px] tracking-label text-fog-muted">
                        {config.label} — COLLECTION
                    </div>
                    <div className="flex flex-col gap-5">
                        <h1 className="font-display text-cta font-bold">{copy.title}</h1>
                        <p className="max-w-145 text-lg text-fog">{copy.description}</p>
                    </div>
                </Cell>

                <Cell
                    span={4}
                    tone="accent"
                    className="flex min-h-64 flex-col justify-between gap-6 p-6 md:p-8"
                >
                    <div className="font-mono text-2xs tracking-label">{copy.collectionLabel}</div>
                    <div>
                        <div className="font-display text-[clamp(72px,10vw,128px)] leading-none font-bold tracking-[-0.06em]">
                            {String(articles.length).padStart(2, "0")}
                        </div>
                        <div className="font-mono text-xs tracking-label">
                            {kind === "research" ? "RESEARCH ITEMS" : "BLOG POSTS"}
                        </div>
                    </div>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 self-start border-t border-ink/20 pt-3 font-mono text-xs tracking-label transition-colors hover:text-ink/60"
                    >
                        BACK TO HOME
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                </Cell>
            </Grid>

            <Grid aria-label={copy.eyebrow} className="border-b border-line">
                <SectionIndex>{index}</SectionIndex>
                <Cell span={8} className="px-6 py-5 font-mono text-[13px] tracking-label text-fg-muted">
                    SELECT AN ITEM TO EXPLORE
                </Cell>

                {articles.map((article) => (
                    <Cell
                        key={article.slug}
                        as="article"
                        span={4}
                        interactive
                        lift
                        className="hover:shadow-[0_24px_48px_-24px_rgb(14_59_52/0.6)]"
                    >
                        <Link
                            href={articleHref(article)}
                            className="flex h-full min-h-90 flex-col gap-4 px-7 py-8"
                        >
                            <span className={cn("flex items-start justify-between gap-3 font-mono text-xs text-fg-muted", hoverMuted)}>
                                {article.meta}
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-4 shrink-0 transition-[color,transform] duration-300 group-hover/cell:translate-x-0.5 group-hover/cell:-translate-y-0.5 group-hover/cell:text-accent"
                                />
                            </span>
                            <h2 className="mt-auto font-display text-[26px] leading-[1.08] font-bold tracking-[-0.03em]">
                                {article.title}
                            </h2>
                            <p className={cn("text-[15px] text-fg-soft", hoverMuted)}>
                                {article.excerpt}
                            </p>
                            <ul className="flex flex-wrap gap-2" aria-label="Tags">
                                {article.tags.map((tag) => (
                                    <li
                                        key={tag}
                                        className="border border-current/20 px-2 py-1 font-mono text-2xs tracking-label"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                            <span className="flex items-center justify-between border-t border-current/20 pt-3.5 font-mono text-xs tracking-label">
                                {copy.actionLabel}
                                <ArrowRight
                                    aria-hidden="true"
                                    className="size-4 transition-[color,transform] duration-300 group-hover/cell:translate-x-2 group-hover/cell:text-accent"
                                />
                            </span>
                        </Link>
                    </Cell>
                ))}
            </Grid>
        </>
    );
}
