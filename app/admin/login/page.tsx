import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/login-form";
import { Tick } from "@/components/ui/Tick";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function LoginPage() {
    if (await getUser()) redirect("/admin");
    const site = await db.site.findUnique({ where: { id: 1 }, select: { initials: true, shortName: true } });

    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 bg-ink p-6 text-paper md:p-10">
            <Tick accent className="top-4 left-4" />
            <Tick accent className="top-4 right-4" />
            <Tick accent className="bottom-4 left-4" />
            <Tick accent className="right-4 bottom-4" />
            <div className="flex w-full max-w-sm flex-col gap-6">
                <Link href="/" className="flex items-center gap-3 self-center">
                    <span className="flex size-10 items-center justify-center bg-accent font-display text-sm font-extrabold text-ink">
                        {site?.initials ?? "SCT"}
                    </span>
                    <span className="font-display text-lg font-bold tracking-[-0.02em]">{site?.shortName ?? "Site admin"}</span>
                </Link>
                <LoginForm className="text-card-foreground" />
                <p className="text-center font-mono text-xs tracking-label text-fog-muted uppercase">Admin · Editing access only</p>
            </div>
        </div>
    );
}
