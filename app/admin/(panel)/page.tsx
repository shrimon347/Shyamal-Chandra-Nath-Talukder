import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { pad } from "@/components/admin/page-header";
import { Tick } from "@/components/ui/Tick";
import { delegate } from "@/lib/admin/records";
import { tables, type TableKey } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

const label = "font-mono text-xs tracking-label uppercase";

export default async function AdminHome() {
    const user = await requireUser();
    const keys = Object.keys(tables) as TableKey[];
    const [counts, research, blog, drafts] = await Promise.all([
        Promise.all(keys.map((key) => delegate(key).count())),
        db.article.count({ where: { kind: "research", published: true } }),
        db.article.count({ where: { kind: "blog", published: true } }),
        db.article.count({ where: { published: false } }),
    ]);
    const countOf = (key: TableKey) => counts[keys.indexOf(key)];

    const stats = [
        { label: "Research", value: research, caption: "published on /research", href: "/admin/article" },
        { label: "Blog posts", value: blog, caption: "published on /blog", href: "/admin/article" },
        { label: "Drafts", value: drafts, caption: "articles not yet published", href: "/admin/article" },
        { label: "Admins", value: countOf("user"), caption: "people who can log in", href: "/admin/user" },
    ];

    return (
        <div className="flex flex-col gap-px border bg-border">
            {/* Hero block, as on the landing page */}
            <section className="relative flex flex-col gap-6 overflow-hidden bg-ink px-6 pt-12 pb-10 text-paper md:px-12">
                <Tick accent className="top-4 left-4" />
                <Tick accent className="top-4 right-4" />
                <div className={`${label} text-fog-muted`}>00/ ADMIN — {user.name}</div>
                <h1 className="max-w-3xl text-[clamp(36px,4.6vw,64px)] leading-[1.05] font-bold tracking-[-0.045em]">
                    Everything on the site,{" "}
                    <span className="bg-accent px-[0.14em] text-ink box-decoration-clone">in one place.</span>
                </h1>
                <p className="max-w-xl text-lg text-fog">Edit any section below. Changes go live on the site as soon as you save.</p>
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex min-h-12 items-center gap-2.5 self-start border border-accent bg-accent px-5 font-bold text-ink transition-colors"
                >
                    View the site
                    <ArrowUpRightIcon aria-hidden="true" className="size-4.5 transition-transform group-hover/btn:translate-x-0.5" />
                </a>
            </section>

            {/* Stats, in the hero stat style */}
            <section aria-label="Summary" className="grid grid-cols-1 gap-px sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <Link key={stat.label} href={stat.href} className="group flex flex-col gap-3 bg-background p-6 transition-colors hover:bg-accent">
                        <span className={`${label} text-muted-foreground`}>{stat.label}</span>
                        <span className="font-display text-[56px] leading-none font-bold tracking-[-0.04em] tabular-nums">{pad(stat.value)}</span>
                        <span className="text-sm text-muted-foreground">{stat.caption}</span>
                    </Link>
                ))}
            </section>

            {/* Section header row */}
            <div className="flex items-center gap-3 bg-background px-5 py-4 font-mono text-[13px] tracking-label">
                <span className="flex h-7 min-w-9 items-center justify-center bg-ink px-2 text-xs font-medium text-accent">01</span>
                <span className="font-semibold">CONTENT</span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
                <span className="text-muted-foreground">{pad(keys.length)} TABLES</span>
            </div>

            {/* Table cards: invert to ink on hover, like the Expertise cards */}
            <section aria-label="Tables" className="grid grid-cols-1 gap-px sm:grid-cols-2 xl:grid-cols-3">
                {keys.map((key, index) => (
                    <Link
                        key={key}
                        href={`/admin/${key}`}
                        className="group/cell flex min-h-52 flex-col gap-3 bg-background px-6 py-7 transition-colors duration-250 hover:bg-ink hover:text-paper"
                    >
                        <div className="flex items-center justify-between">
                            <span className={`${label} text-muted-foreground group-hover/cell:text-fog-muted`}>{pad(index + 1)}</span>
                            <span className={`${label} text-muted-foreground group-hover/cell:text-fog-muted`}>{tables[key].group}</span>
                        </div>
                        <h2 className="mt-auto text-[24px] leading-[1.1] font-bold tracking-[-0.03em]">{tables[key].label}</h2>
                        <p className="text-sm text-muted-foreground group-hover/cell:text-fog">{tables[key].description}</p>
                        <span className={`${label} flex items-center justify-between border-t border-current/20 pt-3`}>
                            {pad(countOf(key))} {countOf(key) === 1 ? "ROW" : "ROWS"}
                            <ArrowRightIcon
                                aria-hidden="true"
                                className="size-4 transition-[color,transform] duration-300 group-hover/cell:translate-x-1.5 group-hover/cell:text-primary"
                            />
                        </span>
                    </Link>
                ))}
            </section>
        </div>
    );
}
