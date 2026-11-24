import { cn } from "@/lib/cn";

/** Registration-mark crosshair placed on block corners. Position it with `className`. */
export function Tick({ accent, className }: { accent?: boolean; className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute z-2 size-2.75",
                "before:absolute before:top-0 before:left-1.25 before:h-2.75 before:w-px before:bg-current",
                "after:absolute after:top-1.25 after:left-0 after:h-px after:w-2.75 after:bg-current",
                accent ? "text-accent" : "text-fg",
                className,
            )}
        />
    );
}
