/**
 * Research detail page — /research/[slug]
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleDetail } from "@/components/article/ArticleDetail";
import { PageShell } from "@/components/layout/PageShell";
import { getArticle, getArticles } from "@/lib/articles";

export function generateStaticParams() {
    return getArticles("research").map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const article = getArticle("research", slug);
    if (!article) return {};
    return { title: `${article.title} — Shyamal Talukder`, description: article.excerpt };
}

export default async function ResearchPage({ params }: PageProps<"/research/[slug]">) {
    const { slug } = await params;
    const article = getArticle("research", slug);
    if (!article) notFound();

    return (
        <PageShell>
            <ArticleDetail article={article} />
        </PageShell>
    );
}
