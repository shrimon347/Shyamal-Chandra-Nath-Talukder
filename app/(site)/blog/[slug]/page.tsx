/**
 * Blog post detail page — /blog/[slug]
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleDetail } from "@/components/article/ArticleDetail";
import { PageShell } from "@/components/layout/PageShell";
import { getArticle, getArticles } from "@/lib/articles";

export function generateStaticParams() {
    return getArticles("blog").map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const article = getArticle("blog", slug);
    if (!article) return {};
    return { title: `${article.title} — Shyamal Talukder`, description: article.excerpt };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
    const { slug } = await params;
    const article = getArticle("blog", slug);
    if (!article) notFound();

    return (
        <PageShell>
            <ArticleDetail article={article} />
        </PageShell>
    );
}
