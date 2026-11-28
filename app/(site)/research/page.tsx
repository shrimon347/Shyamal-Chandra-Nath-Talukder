import type { Metadata } from "next";

import { ArticleIndex } from "@/components/article/ArticleIndex";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
    title: "Research — Shyamal Talukder",
    description: "Research, publications and policy work by Shyamal Talukder.",
};

export default function ResearchIndexPage() {
    return (
        <PageShell>
            <ArticleIndex kind="research" />
        </PageShell>
    );
}
