/**
 * Fills an empty database with the content the site shows today.
 * Refuses to run when data exists, so it can never overwrite admin edits.
 */
import "dotenv/config";
import { db } from "../lib/db";
import { blogPosts, researchArticles } from "../lib/articles";
import { aboutFacts, contactFacts, education, employers, expertise, heroStats, LINKEDIN_URL, skills, timeline } from "../lib/content";

const timelineColor = { "bg-sage": "sage", "bg-sage-light": "sageLight", "bg-paper": "paper", "bg-white": "white" } as const;
const employerDuration: Record<string, { duration: string; months: number }> = {
    IIFC: { duration: "8 YRS 3 MOS", months: 99 },
    BEPZA: { duration: "13 YRS 11 MOS", months: 167 },
};
const order = (index: number) => index + 1;

async function main() {
    if (await db.site.findUnique({ where: { id: 1 } })) {
        console.log("Database already has content. Seed skipped.");
        return;
    }

    await db.$transaction([
        db.site.create({
            data: {
                fullName: "Shyamal Chandra Nath Talukder",
                shortName: "Shyamal Talukder",
                initials: "SCT",
                wordmark: "TALUKDER",
                roleLine: "EXECUTIVE DIRECTOR · REFORMS & CAPACITY BUILDING · IIFC",
                locationLine: "DHAKA, BANGLADESH · GMT+6",
                email: null,
                linkedinUrl: LINKEDIN_URL,
                portraitUrl: null,
                seoTitle: "Shyamal Chandra Nath Talukder — Economist",
                seoDescription:
                    "Economic and econometric modeling, data analysis and macroeconomic research — applied to trade, investment and public-policy reform in Bangladesh.",
                footerTagline: "ECONOMIST · DHAKA",
                heroEyebrow: "00/ SHYAMAL CHANDRA NATH TALUKDER — ECONOMIST",
                heroLine1: "Modeling the economy.",
                heroLine2: "Shaping",
                heroHighlight: "policy reform.",
                heroIntro:
                    "Economic and econometric modeling, data analysis and macroeconomic research — applied to trade, investment and public-policy reform in Bangladesh.",
                heroButton: "See the career path",
                experienceYears: 22,
                experienceRange: "NOV 2004 → NOW",
                experienceCaption: "years in economic policy, trade & investment",
                aboutBody: [
                    "Shyamal Chandra Nath Talukder is an economist based in Dhaka who works where economic analysis meets policy delivery. He is Executive Director (Reforms & Capacity Building) at the **Infrastructure Investment Facilitation Company (IIFC)**, where he has served since 2018 as Joint Director and Additional Director.",
                    "Before IIFC he spent almost 14 years at the **Bangladesh Export Processing Zones Authority (BEPZA)**, working on trade facilitation and monitoring business activity in the export processing zones. His academic training spans economics, econometrics and international trade, and he is now pursuing a PhD in Economics.",
                ].join("\n\n"),
                careerStart: "NOV 2004",
                careerEnd: "NOW",
                careerSummary: "22 YEARS · 5 ROLES · 2 INSTITUTIONS",
                quoteText: "[A short statement on how economics should serve policy — in his own words.]",
                quoteAuthor: "— SHYAMAL C. N. TALUKDER",
                contactLead: "Working on reform, research or investment policy?",
                contactHighlight: "Let’s talk.",
            },
        }),
        db.sectionHeading.createMany({
            data: [
                { key: "about", index: "01/ABOUT", title: "Two decades turning economic evidence into institutional reform.", caption: "EVIDENCE → INSTITUTIONAL REFORM" },
                { key: "expertise", index: "02/EXPERTISE", title: "What he brings to the table" },
                { key: "career", index: "03/CAREER", title: "From export zones to infrastructure reform" },
                { key: "education", index: "04/EDUCATION", title: "A lifelong student of economics" },
                { key: "research", index: "05/RESEARCH", title: "CURRENT WORK & WRITING" },
                { key: "blog", index: "06/BLOG", title: "Notes on economics & policy" },
                { key: "contact", index: "07/CONTACT", title: "", caption: "REFORM · RESEARCH · INVESTMENT POLICY" },
            ],
        }),
        db.heroStat.createMany({
            data: [
                ...heroStats.map((s, i) => ({ order: order(i), label: s.label, value: String(s.value).padStart(s.pad, "0"), caption: s.caption })),
                { order: heroStats.length + 1, label: "DOCTORATE", value: "PhD", caption: "Economics · in progress, 2025–28" },
            ],
        }),
        db.skill.createMany({ data: skills.map((name, i) => ({ order: order(i), name })) }),
        db.aboutFact.createMany({ data: aboutFacts.map((f, i) => ({ order: order(i), ...f })) }),
        db.expertise.createMany({ data: expertise.map((e, i) => ({ order: order(i), ...e })) }),
        db.timelineSegment.createMany({
            data: timeline.map((t, i) => ({ order: order(i), label: t.label, months: t.weight, color: timelineColor[t.className] })),
        }),
        ...employers.map((e, i) =>
            db.employer.create({
                data: {
                    order: order(i),
                    short: e.short,
                    name: e.name,
                    meta: e.meta,
                    ...employerDuration[e.short],
                    tone: e.tone,
                    skills: e.skills,
                    roles: { create: e.roles.map((r, j) => ({ order: order(j), title: r.title, period: r.period, current: r.current ?? false })) },
                },
            }),
        ),
        db.degree.createMany({
            data: education.map((d, i) => ({ order: order(i), period: d.period, title: d.title, school: d.school, focus: d.focus ?? null, inProgress: d.inProgress ?? false })),
        }),
        db.contactFact.createMany({ data: contactFacts.map((f, i) => ({ order: order(i), ...f })) }),
        db.article.createMany({
            data: [researchArticles, blogPosts].flatMap((list) => list.map((a, i) => ({ order: order(i), ...a }))),
        }),
    ]);

    console.log("Seed done.");
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => db.$disconnect());
