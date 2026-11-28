import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";

import { logout } from "@/app/admin/actions";
import { Button, buttonVariants } from "@/components/admin/ui/button";
import { Separator } from "@/components/admin/ui/separator";
import { tables } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";

const groups = Object.entries(tables).reduce<Record<string, { key: string; label: string }[]>>((acc, [key, table]) => {
    (acc[table.group] ??= []).push({ key, label: table.label });
    return acc;
}, {});

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
    const user = await requireUser();

    return (
        <div className="flex min-h-dvh flex-col md:flex-row">
            <aside className="flex shrink-0 flex-col gap-4 border-b bg-muted/40 p-4 md:w-60 md:border-r md:border-b-0">
                <Link href="/admin" className="text-base font-semibold">
                    Site admin
                </Link>
                <nav className="flex flex-col gap-3 text-sm">
                    {Object.entries(groups).map(([group, items]) => (
                        <div key={group} className="flex flex-col gap-1">
                            <div className="text-xs font-medium text-muted-foreground">{group}</div>
                            {items.map((item) => (
                                <Link key={item.key} href={`/admin/${item.key}`} className="rounded-md px-2 py-1 hover:bg-accent">
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    ))}
                </nav>
                <Separator />
                <div className="flex flex-col gap-2 text-sm">
                    <span className="truncate text-muted-foreground">{user.email}</span>
                    <Link href="/" target="_blank" className={buttonVariants({ variant: "outline", size: "sm" })}>
                        <ExternalLink /> View site
                    </Link>
                    <form action={logout}>
                        <Button type="submit" variant="ghost" size="sm" className="w-full">
                            <LogOut /> Log out
                        </Button>
                    </form>
                </div>
            </aside>
            <main className="min-w-0 flex-1 p-6 md:p-10">{children}</main>
        </div>
    );
}
