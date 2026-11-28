import { Skeleton } from "@/components/admin/ui/skeleton";

/** Loading state for admin pages: title, toolbar and table rows. */
export function PageSkeleton() {
    return (
        <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading">
            <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-56" />
                <Skeleton className="h-4 w-80" />
            </div>
            <Skeleton className="h-9 w-64" />
            <div className="flex flex-col gap-2">
                {Array.from({ length: 6 }, (_, i) => (
                    <Skeleton key={i} className="h-10 w-full" />
                ))}
            </div>
        </div>
    );
}
