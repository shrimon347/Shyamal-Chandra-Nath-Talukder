/**
 * All copy for the site, read from the database (edited in /admin).
 * Cached with the `content` tag: pages stay static, and every admin save
 * calls `updateTag("content")` so the next visit shows the change.
 */
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import type { Icon, Tone } from "@/lib/generated/prisma/enums";

export type { Tone };
export type ExpertiseIcon = Icon;

const NAV_SECTIONS = ["about", "expertise", "career", "education", "research", "blog"] as const;
export type SectionKey = (typeof NAV_SECTIONS)[number] | "contact";

export async function getContent() {
    "use cache";
    cacheLife("max");
    cacheTag("content");

    const order = { orderBy: { order: "asc" } } as const;
    const [site, headings, heroStats, skills, aboutFacts, expertise, timeline, employers, education, contactFacts] =
        await Promise.all([
            db.site.findUnique({ where: { id: 1 } }),
            db.sectionHeading.findMany(),
            db.heroStat.findMany(order),
            db.skill.findMany(order),
            db.aboutFact.findMany(order),
            db.expertise.findMany(order),
            db.timelineSegment.findMany(order),
            db.employer.findMany({ ...order, include: { roles: order } }),
            db.degree.findMany(order),
            db.contactFact.findMany(order),
        ]);
    if (!site) throw new Error("Site content is missing. Run `npx prisma db seed`.");

    // Plain data only: cached results must be serialisable.
    const sections = Object.fromEntries(
        [...NAV_SECTIONS, "contact" as const].map((key) => {
            const row = headings.find((heading) => heading.key === key);
            return [key, { index: row?.index ?? key.toUpperCase(), title: row?.title ?? "", caption: row?.caption ?? "" }];
        }),
    ) as Record<SectionKey, { index: string; title: string; caption: string }>;

    return {
        site,
        sections,
        navItems: NAV_SECTIONS.map((key) => ({ href: `#${key}` as const, label: sections[key].index })),
        heroStats,
        skills: skills.map((skill) => skill.name),
        aboutFacts,
        expertise,
        timeline,
        employers,
        education,
        contactFacts,
        // Read here, inside the cache, because the current time can't be read while a page prerenders.
        year: new Date().getFullYear(),
    };
}

export type Content = Awaited<ReturnType<typeof getContent>>;
export type Employer = Content["employers"][number];
export type Degree = Content["education"][number];
