import type { Metadata } from "next";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/admin/page-skeleton";
import { Toaster } from "@/components/admin/ui/sonner";

export const metadata: Metadata = {
    title: "Admin",
    robots: { index: false, follow: false },
};

// Admin pages read the login cookie and fresh rows on every request, so they stream inside Suspense.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
    return (
        <div className="admin">
            <Suspense
                fallback={
                    <div className="p-6">
                        <PageSkeleton />
                    </div>
                }
            >
                {children}
            </Suspense>
            <Toaster richColors position="top-right" />
        </div>
    );
}
