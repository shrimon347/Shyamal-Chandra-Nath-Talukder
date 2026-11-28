import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex, SectionTitle } from "@/components/ui/Section";
import { articleHref, getArticles } from "@/lib/articles";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/cn";
import { hoverMuted } from "@/lib/styles";

export async function Blog() {
    const [{ sections }, blogPosts] = await Promise.all([getContent(), getArticles("blog")]);
    const heading = sections.blog;

    return (
        <Grid id="blog" className="border-b border-line">
            <SectionIndex>{heading.index}</SectionIndex>
            <SectionTitle
                caption={heading.caption}
                action={
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 pb-1 font-mono text-xs tracking-label transition-colors hover:text-fg-muted"
                    >
                        VIEW ALL POSTS
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                }
            >
                {heading.title}
            </SectionTitle>

            {blogPosts.map((post) => (
                <Cell
                    key={post.slug}
                    as="article"
                    span={4}
                    interactive
                    lift
                    className="hover:shadow-[0_24px_48px_-24px_rgb(14_59_52/0.6)]"
                >
                    <Link
                        href={articleHref(post)}
                        className={cn(
                            "relative flex h-full min-h-80 flex-col gap-3.5 px-7 py-8",
                            // lime bar grows in along the bottom edge
                            "after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-accent",
                            "after:transition-transform after:duration-500 after:ease-out group-hover/cell:after:scale-x-100",
                        )}
                    >
                        <span className={cn("font-mono text-xs text-fg-muted", hoverMuted)}>{post.meta}</span>
                        <h3 className="mt-auto font-display text-[26px] leading-[1.08] font-bold tracking-[-0.03em]">
                            {post.title}
                        </h3>
                        <p className={cn("text-[15px] text-fg-soft", hoverMuted)}>{post.excerpt}</p>
                        <span className="flex items-center justify-between border-t border-current/20 pt-3.5 font-mono text-xs tracking-label">
                            READ POST
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 transition-[color,transform] duration-300 group-hover/cell:translate-x-2 group-hover/cell:text-accent"
                            />
                        </span>
                    </Link>
                </Cell>
            ))}
        </Grid>
    );
}
