/**
 * Research items and blog posts, read from the database (edited in /admin).
 * Each published one gets a detail page at /research/[slug] or /blog/[slug].
 */
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";

export type ArticleKind = "research" | "blog";

export type ArticleBlock =
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "quote"; text: string }
    | { type: "list"; items: string[] };

export type Article = {
    kind: ArticleKind;
    slug: string;
    /** Mono label shown above the title, e.g. "PHD · JAGANNATH UNIVERSITY". */
    meta: string;
    title: string;
    excerpt: string;
    /** Key facts shown beside the title on the detail page. */
    details: { label: string; value: string }[];
    tags: string[];
    body: ArticleBlock[];
};

export const articleKinds = {
    research: { label: "RESEARCH", backHref: "/research", backLabel: "ALL RESEARCH" },
    blog: { label: "BLOG", backHref: "/blog", backLabel: "ALL POSTS" },
} as const satisfies Record<ArticleKind, { label: string; backHref: string; backLabel: string }>;

export async function getArticles(kind: ArticleKind): Promise<Article[]> {
    "use cache";
    cacheLife("max");
    cacheTag("content");

    const rows = await db.article.findMany({ where: { kind, published: true }, orderBy: { order: "asc" } });
    // `details` and `body` are JSON columns; the admin checks their shape on every save.
    return rows.map((row) => ({
        kind: row.kind,
        slug: row.slug,
        meta: row.meta,
        title: row.title,
        excerpt: row.excerpt,
        details: row.details as Article["details"],
        tags: row.tags,
        body: row.body as ArticleBlock[],
    }));
}

export async function getArticle(kind: ArticleKind, slug: string): Promise<Article | undefined> {
    return (await getArticles(kind)).find((article) => article.slug === slug);
}

/** Static params for a detail route. Cache Components needs at least one, even when none are published. */
export async function articleParams(kind: ArticleKind) {
    const slugs = (await getArticles(kind)).map((article) => ({ slug: article.slug }));
    return slugs.length ? slugs : [{ slug: "none" }];
}

export function articleHref(article: Pick<Article, "kind" | "slug">): string {
    return `/${article.kind}/${article.slug}`;
}

/** Stable id for an in-page heading anchor. */
export function headingId(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}
