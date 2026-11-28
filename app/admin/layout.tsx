import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Admin",
    robots: { index: false, follow: false },
};

// Admin pages read the login cookie and fresh rows on every request, so they stream inside Suspense.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
    return (
        <div className="admin">
            <Suspense fallback={<p className="p-8 text-sm text-muted-foreground">Loading…</p>}>{children}</Suspense>
        </div>
    );
}
