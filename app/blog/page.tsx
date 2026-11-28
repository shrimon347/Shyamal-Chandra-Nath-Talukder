import type { Metadata } from "next";

import { ArticleIndex } from "@/components/article/ArticleIndex";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
    title: "Blog — Shyamal Talukder",
    description: "Writing on economics and policy by Shyamal Talukder.",
};

export default function BlogIndexPage() {
    return (
        <PageShell>
            <ArticleIndex kind="blog" />
        </PageShell>
    );
}
