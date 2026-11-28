import Link from "next/link";

import { buttonVariants } from "@/components/admin/ui/button";

export default function AdminNotFound() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
            <h1 className="font-heading text-2xl font-bold">Page not found</h1>
            <p className="text-sm text-muted-foreground">This admin page doesn’t exist.</p>
            <Link href="/admin" className={buttonVariants()}>
                Back to dashboard
            </Link>
        </div>
    );
}
