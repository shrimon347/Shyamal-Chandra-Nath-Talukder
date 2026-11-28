/**
 * The site's original content. Used only by `prisma/seed.ts` to fill an empty
 * database; after that the admin panel is the source of truth.
 */
import type { Article, ArticleBlock } from "../lib/articles";

export type Tone = "paper" | "ink" | "accent";

export const LINKEDIN_URL = "https://www.linkedin.com/in/shyamal-econ/";

export const heroStats = [
    { label: "ROLES", value: 5, pad: 2, caption: "from Assistant Manager to Executive Director" },
    { label: "INSTITUTIONS", value: 2, pad: 2, caption: "BEPZA and IIFC" },
    { label: "MASTER'S-LEVEL", value: 3, pad: 2, caption: "MSc, Master's & MPhil" },
] as const;

export const skills = [
    "Economic & Econometric Modeling",
    "Macroeconomic Research",
    "Data Analysis",
    "Policy Reforms",
    "Trade Facilitation",
    "Advanced Econometrics",
    "Trade & Tariff Policies",
    "Market Research",
] as const;

export const aboutFacts = [
    { label: "BASED IN", value: "Dhaka, Bangladesh", tone: "paper" },
    { label: "CURRENT ROLE", value: "Executive Director, IIFC", tone: "paper" },
    { label: "FOCUS", value: "Reforms & capacity building", tone: "ink" },
] as const satisfies ReadonlyArray<{ label: string; value: string; tone: Tone }>;

export type ExpertiseIcon = "model" | "trend" | "institution" | "chart" | "exchange" | "search";

export const expertise = [
    {
        title: "Economic & econometric modeling",
        body: "Quantitative models that test assumptions and support evidence-based decisions.",
        icon: "model",
        tone: "ink",
    },
    {
        title: "Macroeconomic research",
        body: "International macroeconomics and the forces shaping Bangladesh's economy.",
        icon: "trend",
        tone: "paper",
    },
    {
        title: "Policy reform & capacity building",
        body: "Leading reform work and strengthening institutional capacity at IIFC.",
        icon: "institution",
        tone: "paper",
    },
    {
        title: "Data analysis",
        body: "Turning economic and business data into decision-ready insight.",
        icon: "chart",
        tone: "paper",
    },
    {
        title: "Trade facilitation & tariff policy",
        body: "Export-zone experience at BEPZA plus graduate study of trade and tariffs.",
        icon: "exchange",
        tone: "accent",
    },
    {
        title: "Policy & market research",
        body: "Research for infrastructure investment and business-activity monitoring.",
        icon: "search",
        tone: "paper",
    },
] as const satisfies ReadonlyArray<{ title: string; body: string; icon: ExpertiseIcon; tone: Tone }>;

/** Career timeline bar — `weight` is months spent in each role. */
export const timeline = [
    { label: "Asst. Manager", weight: 64, className: "bg-sage" },
    { label: "Deputy Manager / Manager (In Charge)", weight: 103, className: "bg-sage-light" },
    { label: "Joint Director", weight: 46, className: "bg-paper" },
    { label: "Additional Director", weight: 52, className: "bg-white" },
] as const;

export type Role = { title: string; period: string; current?: boolean };

export type Employer = {
    short: string;
    name: string;
    meta: string;
    tone: "ink" | "mist";
    roles: Role[];
    skills: string;
};

export const employers: Employer[] = [
    {
        short: "IIFC",
        name: "Infrastructure Investment Facilitation Company",
        meta: "FULL-TIME · DHAKA · 8 YRS 3 MOS",
        tone: "ink",
        roles: [
            { title: "Executive Director (Reforms & Capacity Building)", period: "SEP 2026 — PRESENT", current: true },
            { title: "Additional Director", period: "JUN 2022 — SEP 2026 · 4 YRS 4 MOS" },
            { title: "Joint Director", period: "SEP 2018 — JUN 2022 · 3 YRS 10 MOS" },
        ],
        skills: "SKILLS → POLICY RESEARCH · MARKET RESEARCH",
    },
    {
        short: "BEPZA",
        name: "Bangladesh Export Processing Zones Authority",
        meta: "FULL-TIME · BANGLADESH · 13 YRS 11 MOS",
        tone: "mist",
        roles: [
            { title: "Deputy Manager / Manager (In Charge)", period: "MAR 2010 — SEP 2018 · 8 YRS 7 MOS" },
            { title: "Assistant Manager", period: "NOV 2004 — MAR 2010 · 5 YRS 5 MOS" },
        ],
        skills: "SKILLS → TRADE FACILITATION · BUSINESS ACTIVITY MONITORING",
    },
];

export type Degree = {
    period: string;
    title: string;
    school: string;
    focus?: string;
    inProgress?: boolean;
};

export const education: Degree[] = [
    {
        period: "2025 — 2028",
        title: "Doctor of Philosophy, Economics",
        school: "Jagannath University, Dhaka",
        inProgress: true,
    },
    {
        period: "2021 — 2023",
        title: "Master of Philosophy, Economics",
        school: "Bangladesh University of Professionals (BUP)",
        focus: "ACADEMIC RESEARCH · RESEARCH METHODOLOGY",
    },
    {
        period: "2018 — 2021",
        title: "Master's, International Trade & Business",
        school: "University of Dhaka",
        focus: "INTL. MACROECONOMICS · TRADE & TARIFF POLICY",
    },
    {
        period: "2000 — 2002",
        title: "Master of Science, Economics",
        school: "University of Calcutta",
        focus: "ADVANCED ECONOMETRICS · OPERATIONS RESEARCH",
    },
];

export const contactFacts = [
    { label: "LOCATION", value: "Dhaka, Bangladesh" },
    { label: "ORGANISATION", value: "IIFC" },
    { label: "LINKEDIN", value: "/in/shyamal-econ" },
] as const;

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
