/**
 * Admin page header in the landing page's section style: an index chip and
 * caption row ("03/CAREER · …"), then the display headline and the page action,
 * drawn on the same 1px hairline grid.
 */
export function PageHeader({
    index,
    name,
    title,
    description,
    action,
}: {
    /** Two-digit number shown in the ink chip, e.g. "03". */
    index: string;
    name: string;
    title: string;
    description: string;
    action?: React.ReactNode;
}) {
    return (
        <header className="grid grid-cols-12 gap-px border bg-border">
            <div className="col-span-12 flex items-center gap-3 bg-background px-5 py-4 font-mono text-[13px] tracking-label md:col-span-4">
                <span className="flex h-7 min-w-9 items-center justify-center bg-ink px-2 text-xs font-medium text-accent">{index}</span>
                <span className="font-semibold uppercase">{name}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>
            <p className="col-span-12 flex items-center bg-background px-5 py-4 font-mono text-[13px] tracking-label text-muted-foreground uppercase md:col-span-8">
                {description}
            </p>
            <div className="col-span-12 flex flex-wrap items-end justify-between gap-4 bg-background px-5 pt-8 pb-6">
                <h1 className="text-[clamp(28px,3.2vw,44px)] leading-none font-bold tracking-[-0.04em]">{title}</h1>
                {action}
            </div>
        </header>
    );
}

/** "3" → "03", the landing page's index format. */
export const pad = (n: number) => String(n).padStart(2, "0");
