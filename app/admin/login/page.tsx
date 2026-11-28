import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/login-form";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function LoginPage() {
    if (await getUser()) redirect("/admin");
    const site = await db.site.findUnique({ where: { id: 1 }, select: { initials: true, shortName: true } });

    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <Link href="/" className="flex items-center gap-2 self-center font-heading font-bold">
                    <div className="flex size-8 items-center justify-center bg-primary text-xs font-extrabold text-primary-foreground">
                        {site?.initials ?? "SCT"}
                    </div>
                    {site?.shortName ?? "Site admin"}
                </Link>
                <LoginForm />
            </div>
        </div>
    );
}
