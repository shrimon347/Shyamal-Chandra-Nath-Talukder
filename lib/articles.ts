/**
 * Research items and blog posts. Each one gets a detail page at
 * /research/[slug] or /blog/[slug]. Bracketed text is placeholder copy
 * to be replaced with the real content.
 */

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
    research: { label: "RESEARCH", index: "05/RESEARCH", backHref: "/#research", backLabel: "ALL RESEARCH" },
    blog: { label: "BLOG", index: "06/BLOG", backHref: "/#blog", backLabel: "ALL POSTS" },
} as const satisfies Record<ArticleKind, { label: string; index: string; backHref: string; backLabel: string }>;

const researchBody: ArticleBlock[] = [
    { type: "h2", text: "Abstract" },
    {
        type: "p",
        text: "[A short summary of the study: the question it asks, the data and method it uses, and the main result in one or two sentences.]",
    },
    { type: "h2", text: "Research question" },
    {
        type: "p",
        text: "[Why this question matters for Bangladesh's economy and policy, and what gap in the existing literature it addresses.]",
    },
    { type: "h2", text: "Data & method" },
    {
        type: "p",
        text: "[Data sources, time period and the econometric or modeling approach used — for example panel regression, time-series analysis or a CGE model.]",
    },
    { type: "h2", text: "Key findings" },
    {
        type: "list",
        items: ["[First finding, stated plainly]", "[Second finding]", "[Third finding]"],
    },
    { type: "quote", text: "[One sentence that captures the central takeaway of the research.]" },
    { type: "h2", text: "Policy implications" },
    {
        type: "p",
        text: "[What the results mean for policymakers, regulators or investors, and the reforms they point towards.]",
    },
];

const blogBody: ArticleBlock[] = [
    {
        type: "p",
        text: "[Opening paragraph: the question this piece answers and why it matters to the current policy debate.]",
    },
    { type: "h2", text: "The context" },
    {
        type: "p",
        text: "[Background the reader needs — recent data, a policy change, or an experience from BEPZA or IIFC that frames the issue.]",
    },
    { type: "h2", text: "What the evidence says" },
    {
        type: "p",
        text: "[The economic reasoning and the numbers behind it. Keep it readable for a non-specialist audience.]",
    },
    {
        type: "list",
        items: ["[Supporting point one]", "[Supporting point two]", "[Supporting point three]"],
    },
    { type: "quote", text: "[A memorable line that sums up the argument.]" },
    { type: "h2", text: "What it means for policy" },
    {
        type: "p",
        text: "[Practical recommendations and the trade-offs involved. Close with what to watch next.]",
    },
];

export const researchArticles: Article[] = [
    {
        kind: "research",
        slug: "phd-dissertation",
        meta: "PHD · JAGANNATH UNIVERSITY",
        title: "[Dissertation topic]",
        excerpt: "[One-paragraph summary of the doctoral research and the question it sets out to answer.]",
        details: [
            { label: "TYPE", value: "Doctoral dissertation" },
            { label: "INSTITUTION", value: "Jagannath University" },
            { label: "PERIOD", value: "2025 — 2028" },
            { label: "STATUS", value: "In progress" },
        ],
        tags: ["ECONOMICS", "ECONOMETRICS"],
        body: researchBody,
    },
    {
        kind: "research",
        slug: "mphil-thesis",
        meta: "MPHIL THESIS · BUP · 2023",
        title: "[Thesis title]",
        excerpt: "[One-paragraph summary of the MPhil thesis, its method and its main finding.]",
        details: [
            { label: "TYPE", value: "MPhil thesis" },
            { label: "INSTITUTION", value: "Bangladesh University of Professionals" },
            { label: "YEAR", value: "2023" },
            { label: "STATUS", value: "Completed" },
        ],
        tags: ["RESEARCH METHODOLOGY", "ECONOMICS"],
        body: researchBody,
    },
    {
        kind: "research",
        slug: "policy-note",
        meta: "PUBLICATION / REPORT",
        title: "[Article, report or policy note]",
        excerpt: "[One-paragraph summary of the publication and who it was written for.]",
        details: [
            { label: "TYPE", value: "[Report / article / policy note]" },
            { label: "PUBLISHER", value: "[Publisher or journal]" },
            { label: "YEAR", value: "[Year]" },
        ],
        tags: ["POLICY", "INVESTMENT"],
        body: researchBody,
    },
];

export const blogPosts: Article[] = [
    {
        kind: "blog",
        slug: "export-zones-and-trade-facilitation",
        meta: "TRADE POLICY · [DATE]",
        title: "[Post title — lessons from export-zone trade facilitation]",
        excerpt: "[Two-line teaser for the post. What will the reader learn?]",
        details: [
            { label: "PUBLISHED", value: "[Date]" },
            { label: "READ TIME", value: "[X] min" },
            { label: "TOPIC", value: "Trade policy" },
        ],
        tags: ["TRADE", "BEPZA"],
        body: blogBody,
    },
    {
        kind: "blog",
        slug: "econometrics-for-better-policy",
        meta: "ECONOMETRICS · [DATE]",
        title: "[Post title — using econometric models in policy decisions]",
        excerpt: "[Two-line teaser for the post. What will the reader learn?]",
        details: [
            { label: "PUBLISHED", value: "[Date]" },
            { label: "READ TIME", value: "[X] min" },
            { label: "TOPIC", value: "Econometrics" },
        ],
        tags: ["MODELING", "DATA"],
        body: blogBody,
    },
    {
        kind: "blog",
        slug: "reforming-infrastructure-investment",
        meta: "REFORM · [DATE]",
        title: "[Post title — reforming infrastructure investment in Bangladesh]",
        excerpt: "[Two-line teaser for the post. What will the reader learn?]",
        details: [
            { label: "PUBLISHED", value: "[Date]" },
            { label: "READ TIME", value: "[X] min" },
            { label: "TOPIC", value: "Policy reform" },
        ],
        tags: ["IIFC", "INFRASTRUCTURE"],
        body: blogBody,
    },
];

const articlesByKind: Record<ArticleKind, Article[]> = { research: researchArticles, blog: blogPosts };

export function getArticles(kind: ArticleKind): Article[] {
    return articlesByKind[kind];
}

export function getArticle(kind: ArticleKind, slug: string): Article | undefined {
    return articlesByKind[kind].find((article) => article.slug === slug);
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
