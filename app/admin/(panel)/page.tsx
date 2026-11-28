import Link from "next/link";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { delegate } from "@/lib/admin/records";
import { tables, type TableKey } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";

export default async function AdminHome() {
    await requireUser();
    const keys = Object.keys(tables) as TableKey[];
    const counts = await Promise.all(keys.map((key) => delegate(key).count()));

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {keys.map((key, index) => (
                    <Link key={key} href={`/admin/${key}`}>
                        <Card className="transition-colors hover:bg-accent">
                            <CardHeader>
                                <CardTitle>{tables[key].label}</CardTitle>
                                <CardDescription>
                                    {tables[key].group} · {counts[index]} {counts[index] === 1 ? "row" : "rows"}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
