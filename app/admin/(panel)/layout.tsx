import { Suspense } from "react";

import { AppSidebar } from "@/components/admin/app-sidebar";
import { PageSkeleton } from "@/components/admin/page-skeleton";
import { SiteHeader } from "@/components/admin/site-header";
import { SidebarInset, SidebarProvider } from "@/components/admin/ui/sidebar";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
    // Login check first: it marks the request dynamic before any database work starts.
    const user = await requireUser();
    const site = await db.site.findUnique({ where: { id: 1 }, select: { initials: true, shortName: true } });

    return (
        <SidebarProvider>
            <AppSidebar user={user} brand={{ initials: site?.initials ?? "SCT", name: site?.shortName ?? "Site" }} />
            <SidebarInset>
                <SiteHeader />
                <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                    <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
