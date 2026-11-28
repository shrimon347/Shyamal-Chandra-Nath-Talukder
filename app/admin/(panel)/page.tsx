import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Badge } from "@/components/admin/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { delegate } from "@/lib/admin/records";
import { tables, type TableKey } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminHome() {
    await requireUser();
    const keys = Object.keys(tables) as TableKey[];
    const [counts, research, blog, drafts] = await Promise.all([
        Promise.all(keys.map((key) => delegate(key).count())),
        db.article.count({ where: { kind: "research", published: true } }),
        db.article.count({ where: { kind: "blog", published: true } }),
        db.article.count({ where: { published: false } }),
    ]);
    const countOf = (key: TableKey) => counts[keys.indexOf(key)];

    const summary = [
        { label: "Research items", value: research, note: "Published on /research", href: "/admin/article" },
        { label: "Blog posts", value: blog, note: "Published on /blog", href: "/admin/article" },
        { label: "Drafts", value: drafts, note: "Articles not yet published", href: "/admin/article" },
        { label: "Admin users", value: countOf("user"), note: "People who can log in", href: "/admin/user" },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="font-heading text-2xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-sm text-muted-foreground">Everything on the public site, in one place. Changes go live as soon as you save.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summary.map((item) => (
                    <Link key={item.label} href={item.href}>
                        <Card className="h-full transition-colors hover:bg-accent">
                            <CardHeader>
                                <CardDescription>{item.label}</CardDescription>
                                <CardTitle className="font-heading text-3xl font-bold tabular-nums">{item.value}</CardTitle>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">{item.note}</CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>

            <div className="flex flex-col gap-3">
                <h2 className="font-heading text-lg font-bold">Content</h2>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {keys.map((key) => (
                        <Link key={key} href={`/admin/${key}`}>
                            <Card className="h-full transition-colors hover:bg-accent">
                                <CardHeader>
                                    <CardTitle>{tables[key].label}</CardTitle>
                                    <CardDescription>{tables[key].description}</CardDescription>
                                    <CardAction>
                                        <ArrowUpRightIcon className="size-4 text-muted-foreground" />
                                    </CardAction>
                                </CardHeader>
                                <CardFooter className="gap-2">
                                    <Badge variant="secondary">{tables[key].group}</Badge>
                                    <span className="text-sm text-muted-foreground">
                                        {countOf(key)} {countOf(key) === 1 ? "row" : "rows"}
                                    </span>
                                </CardFooter>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
