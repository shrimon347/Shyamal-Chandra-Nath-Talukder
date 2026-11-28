import { Spinner } from "@/components/admin/ui/spinner";

/** Loading state for admin pages: a large ring in the focus colour (ink by day, lime by night). */
export function PageLoading() {
    return (
        <div aria-live="polite" className="flex min-h-[60dvh] flex-1 flex-col items-center justify-center gap-4">
            <Spinner className="size-12 text-ring" />
            <span className="font-mono text-xs tracking-label text-muted-foreground uppercase">Loading</span>
        </div>
    );
}
