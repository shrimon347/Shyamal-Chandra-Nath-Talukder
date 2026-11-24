/**
 * All copy for the home page. Sections only render what is defined here.
 */

export type Tone = "paper" | "ink" | "accent";

export const LINKEDIN_URL = "https://www.linkedin.com/in/shyamal-econ/";

export const navItems = [
    { href: "#about", label: "01/ABOUT" },
    { href: "#expertise", label: "02/EXPERTISE" },
    { href: "#career", label: "03/CAREER" },
    { href: "#education", label: "04/EDUCATION" },
    { href: "#research", label: "05/RESEARCH" },
    { href: "#blog", label: "06/BLOG" },
] as const;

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
