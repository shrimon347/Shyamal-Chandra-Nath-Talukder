/**
 * Detail page layout shared by research items and blog posts:
 * title block + key facts, sticky contents + body, then related entries.
 */
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ArticleBody } from "@/components/article/ArticleBody";
import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex } from "@/components/ui/Section";
import { Tick } from "@/components/ui/Tick";
import { articleHref, articleKinds, getArticles, headingId, type Article } from "@/lib/articles";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/cn";
import { hoverMuted } from "@/lib/styles";

const monoLabel = "font-mono text-[13px] tracking-label";
const backLink = "group/back inline-flex items-center gap-2 underline-offset-4 hover:underline";
const backIcon = "size-4 transition-transform duration-200 group-hover/back:-translate-x-1";

export async function ArticleDetail({ article }: { article: Article }) {
    const kind = articleKinds[article.kind];
    const [{ sections }, all] = await Promise.all([getContent(), getArticles(article.kind)]);
    const index = sections[article.kind].index;
    const headings = article.body.filter((block) => block.type === "h2");
    const related = all.filter((item) => item.slug !== article.slug);

    return (
        <>
            {/* Title + key facts */}
            <Grid intro aria-label={article.title} className="border-b border-line">
                <Cell span={4} className={cn("px-6 py-5", monoLabel)}>
                    <Link href={kind.backHref} className={backLink}>
                        <ArrowLeft aria-hidden="true" className={backIcon} />
                        {kind.backLabel}
                    </Link>
                </Cell>
                <Cell span={8} className={cn("px-6 py-5 text-fg-muted", monoLabel)}>
                    {kind.label} · {article.meta}
                </Cell>

                <Cell
                    span={8}
                    tone="ink"
                    className="relative flex min-h-110 flex-col justify-between gap-10 overflow-hidden px-6 pt-14 pb-12 md:px-12"
                >
                    <Tick accent className="top-4 left-4" />
                    <Tick accent className="top-4 right-4" />
                    <div className={cn("text-fog-muted", monoLabel)}>
                        {index} — {article.meta}
                    </div>
                    <div className="flex flex-col gap-6">
                        <h1 className="font-display text-cta font-bold">{article.title}</h1>
                        <p className="max-w-145 text-lg text-fog">{article.excerpt}</p>
                    </div>
                </Cell>

                <Cell span={4} tone="accent" className="flex flex-col justify-between gap-8 p-6">
                    <div className="font-mono text-2xs tracking-label">DETAILS</div>
                    <dl className="border-t border-ink/20">
                        {article.details.map((detail) => (
                            <div key={detail.label} className="border-b border-ink/20 py-3">
                                <dt className="font-mono text-2xs tracking-label">{detail.label}</dt>
                                <dd className="font-display text-xl font-bold tracking-[-0.02em]">{detail.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <ul className="flex flex-wrap gap-2" aria-label="Tags">
                        {article.tags.map((tag) => (
                            <li key={tag} className="border border-ink px-2.5 py-1 font-mono text-2xs">
                                {tag}
                            </li>
                        ))}
                    </ul>
                </Cell>
            </Grid>

            {/* Contents + body */}
            <Grid className="border-b border-line">
                <Cell span={4} className="p-6">
                    <nav aria-label="Contents" className="lg:sticky lg:top-6">
                        <div className="font-mono text-2xs tracking-label text-fg-muted">CONTENTS</div>
                        <ol className="mt-3 border-t border-line">
                            {headings.map((heading, index) => (
                                <li key={heading.text}>
                                    <a
                                        href={`#${headingId(heading.text)}`}
                                        className="flex gap-3 border-b border-line py-2.5 font-mono text-[13px] transition-colors duration-200 hover:bg-canvas-hover"
                                    >
                                        <span className="text-fg-muted">{String(index + 1).padStart(2, "0")}</span>
                                        {heading.text}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </Cell>
                <Cell as="article" span={8} className="px-6 py-12 md:px-12">
                    <ArticleBody blocks={article.body} />
                </Cell>
            </Grid>

            {/* Related */}
            {related.length > 0 && (
                <Grid aria-label={`More ${kind.label.toLowerCase()}`} className="border-b border-line">
                    <SectionIndex>{`MORE ${kind.label}`}</SectionIndex>
                    <Cell span={8} className={cn("px-6 py-5 text-fg-muted", monoLabel)}>
                        <Link href={kind.backHref} className={backLink}>
                            <ArrowLeft aria-hidden="true" className={backIcon} />
                            {kind.backLabel}
                        </Link>
                    </Cell>
                    {related.map((item) => (
                        <Cell key={item.slug} span={6} interactive>
                            <Link href={articleHref(item)} className="flex h-full justify-between gap-3 px-6 py-7">
                                <div>
                                    <div className={cn("font-mono text-2xs text-fg-muted", hoverMuted)}>{item.meta}</div>
                                    <div className="font-display text-[22px] font-semibold">{item.title}</div>
                                </div>
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-5 shrink-0 transition-transform duration-200 group-hover/cell:translate-x-0.5 group-hover/cell:-translate-y-0.5"
                                />
                            </Link>
                        </Cell>
                    ))}
                </Grid>
            )}
        </>
    );
}
