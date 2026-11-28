/**
 * Section header building blocks shared by every grid section.
 */
import { SplitText } from "@/components/motion/SplitText";
import { Cell } from "@/components/ui/Cell";
import { cn } from "@/lib/cn";

/**
 * Left-hand section marker, e.g. "01/ABOUT": the number sits in an ink chip,
 * the name is bold, and a hairline leads to the edge. Vertically centred
 * against the title beside it. Text without a "/" renders without a chip.
 */
export function SectionIndex({ children }: { children: string }) {
    const [number, name] = children.includes("/") ? children.split("/", 2) : [null, children];

    return (
        <Cell span={4} className="flex items-center gap-3 px-6 py-5 font-mono text-[13px] tracking-label">
            {number && (
                <span className="flex h-7 min-w-9 items-center justify-center bg-ink px-2 text-xs font-medium text-accent">
                    {number}
                </span>
            )}
            <span className="font-semibold">{name}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </Cell>
    );
}

/** Right-hand mono caption cell that sits beside a `SectionIndex`. */
export function SectionCaption({ children }: { children: React.ReactNode }) {
    return (
        <Cell span={8} className="px-6 py-5 font-mono text-[13px] tracking-label text-fg-muted">
            {children}
        </Cell>
    );
}

/** Right-hand headline cell that sits beside a `SectionIndex`, with an optional mono caption above. */
export function SectionTitle({ children, caption, action }: { children: string; caption?: string; action?: React.ReactNode }) {
    return (
        <Cell
            span={8}
            className={cn("px-6 pt-10 pb-8", Boolean(action) && "flex flex-wrap items-end justify-between gap-5")}
        >
            <div className="flex flex-col gap-3">
                {caption && <p className="font-mono text-[13px] tracking-label text-fg-muted">{caption}</p>}
                <SectionHeading>{children}</SectionHeading>
            </div>
            {action}
        </Cell>
    );
}

/** Section headline that reveals word by word with its parent cell. */
export function SectionHeading({ className, children }: { className?: string; children: string }) {
    return <SplitText as="h2" by="word" text={children} className={cn("font-display text-h2 font-bold", className)} />;
}
