import { Spinner } from "@/components/admin/ui/spinner";

/** Loading state for admin pages: one centred spinner in the site's lime. */
export function PageLoading() {
    return (
        <div className="flex min-h-[60dvh] flex-1 flex-col items-center justify-center gap-3 text-muted-foreground">
            <Spinner className="size-8 text-primary" />
            <span className="text-sm">Loading…</span>
        </div>
    );
}
