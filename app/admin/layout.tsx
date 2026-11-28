import type { Metadata } from "next";

import { Toaster } from "@/components/admin/ui/sonner";

export const metadata: Metadata = {
    title: "Admin",
    robots: { index: false, follow: false },
};

// Admin pages read the login cookie and fresh rows on every request; each segment's loading.tsx is its Suspense boundary.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
    return (
        <div className="admin">
            {children}
            <Toaster position="top-right" />
        </div>
    );
}
