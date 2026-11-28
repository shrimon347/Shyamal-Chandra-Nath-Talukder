"use client";

/**
 * Read-only details panel for one row, in the landing page's style: an ink
 * header with the row's name and status, then a hairline grid of its fields,
 * each shown the way the public site would show it.
 */
import { ExternalLinkIcon, PencilIcon } from "lucide-react";

import type { Relations } from "@/components/admin/RecordForm";
import { Button } from "@/components/admin/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/admin/ui/sheet";
import { Tick } from "@/components/ui/Tick";
import type { Block } from "@/lib/admin/parse";
import type { Field, Table, TableKey } from "@/lib/admin/tables";

type Row = Record<string, unknown>;

/** Field types that need the full width of the grid. */
const WIDE = new Set<Field["type"]>(["textarea", "blocks", "pairs", "tags"]);

/** Site colours behind the tone / colour options, shown as swatches. */
const swatches: Record<string, string> = {
    paper: "bg-paper",
    ink: "bg-ink",
    accent: "bg-lime",
    mist: "bg-mist",
    sage: "bg-sage",
    sageLight: "bg-sage-light",
    white: "bg-white",
};

const chip = "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-2xs tracking-label uppercase";

function Empty() {
    return <span className="text-muted-foreground italic">Not set</span>;
}

function BlocksPreview({ blocks }: { blocks: Block[] }) {
    if (!blocks.length) return <Empty />;
    return (
        <div className="flex flex-col gap-3 text-[15px] leading-relaxed">
            {blocks.map((block, index) => {
                switch (block.type) {
                    case "h2":
                        return (
                            <h3 key={index} className="pt-2 text-xl font-bold tracking-[-0.02em] first:pt-0">
                                {block.text}
                            </h3>
                        );
                    case "quote":
                        return (
                            <blockquote key={index} className="border-l-4 border-ink bg-muted px-4 py-3 font-display text-lg font-semibold dark:border-lime">
                                {block.text}
                            </blockquote>
                        );
                    case "list":
                        return (
                            <ul key={index} className="flex flex-col gap-1.5">
                                {block.items.map((item, i) => (
                                    <li key={i} className="flex gap-3">
                                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-current" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        );
                    default:
                        return (
                            <p key={index} className="text-muted-foreground">
                                {block.text}
                            </p>
                        );
                }
            })}
        </div>
    );
}

function Value({ field, value, relations }: { field: Field; value: unknown; relations: Relations }) {
    if (field.type === "checkbox") {
        return (
            <span className={`${chip} ${value ? "border-ink bg-ink text-lime" : "text-muted-foreground"}`}>
                <span aria-hidden="true" className={`size-1.5 ${value ? "bg-lime" : "bg-current"}`} />
                {value ? "Yes" : "No"}
            </span>
        );
    }
    if (value == null || value === "" || (Array.isArray(value) && !value.length)) return <Empty />;

    switch (field.type) {
        case "relation":
            return <span className="font-semibold">{relations[field.name]?.find((option) => option.value === value)?.label ?? String(value)}</span>;
        case "select":
            return (
                <span className="inline-flex items-center gap-2 font-semibold">
                    {swatches[String(value)] && <span aria-hidden="true" className={`size-4 border ${swatches[String(value)]}`} />}
                    {String(value)}
                </span>
            );
        case "number":
            return <span className="font-display text-3xl leading-none font-bold tracking-[-0.03em] tabular-nums">{String(value)}</span>;
        case "url":
        case "email": {
            const href = field.type === "email" ? `mailto:${value}` : String(value);
            return (
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1.5 font-semibold underline-offset-4 hover:underline">
                    <span className="truncate">{String(value)}</span>
                    <ExternalLinkIcon aria-hidden="true" className="size-3.5 shrink-0" />
                </a>
            );
        }
        case "tags":
            return (
                <div className="flex flex-wrap gap-1.5">
                    {(value as string[]).map((tag) => (
                        <span key={tag} className={chip}>
                            {tag}
                        </span>
                    ))}
                </div>
            );
        case "pairs":
            return (
                <dl className="border-t">
                    {(value as { label: string; value: string }[]).map((pair, index) => (
                        <div key={index} className="flex items-baseline justify-between gap-4 border-b py-2.5">
                            <dt className="font-mono text-2xs tracking-label text-muted-foreground uppercase">{pair.label}</dt>
                            <dd className="text-right font-display text-lg font-bold tracking-[-0.02em]">{pair.value}</dd>
                        </div>
                    ))}
                </dl>
            );
        case "blocks":
            return <BlocksPreview blocks={value as Block[]} />;
        case "textarea":
            return <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{String(value)}</p>;
        default:
            return <span className="font-semibold break-words">{String(value)}</span>;
    }
}

export function RecordSheet({
    table,
    open,
    onOpenChange,
    row,
    relations,
    name,
    index,
    onEdit,
}: {
    table: Table & { key: TableKey };
    open: boolean;
    onOpenChange: (open: boolean) => void;
    row: Row | null;
    relations: Relations;
    /** The row's display name, used as the headline. */
    name: string;
    /** Two-digit table number for the index chip. */
    index: string;
    onEdit: () => void;
}) {
    const fields = table.fields.filter((field) => field.type !== "password");
    // Yes/no fields read as status in the header, e.g. "Published" or "Current".
    const statuses = row ? fields.filter((field) => field.type === "checkbox" && row[field.name]) : [];

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full gap-0 p-0 sm:max-w-2xl [&>[data-slot=sheet-close]]:top-4 [&>[data-slot=sheet-close]]:right-4 [&>[data-slot=sheet-close]]:text-paper [&>[data-slot=sheet-close]]:hover:bg-paper/10">
                <SheetHeader className="relative gap-4 bg-ink px-6 pt-12 pb-8 text-paper md:px-8">
                    <Tick accent className="top-4 left-4" />
                    <div className="flex items-center gap-3 font-mono text-[13px] tracking-label">
                        <span className="flex h-7 min-w-9 items-center justify-center bg-lime px-2 text-xs font-medium text-ink">{index}</span>
                        <span className="font-semibold text-fog-muted uppercase">{table.label}</span>
                    </div>
                    <SheetTitle className="text-[clamp(26px,3vw,36px)] leading-[1.05] font-bold tracking-[-0.035em] text-paper">
                        {name || "Untitled"}
                    </SheetTitle>
                    <SheetDescription className="text-fog">{table.description}</SheetDescription>
                    {statuses.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {statuses.map((field) => (
                                <span key={field.name} className={`${chip} border-lime bg-lime text-ink`}>
                                    {field.label}
                                </span>
                            ))}
                        </div>
                    )}
                </SheetHeader>

                {row && (
                    <dl className="grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-px overflow-y-auto bg-border">
                        {fields.map((field) => (
                            <div key={field.name} className={`flex flex-col gap-2 bg-popover px-6 py-5 md:px-8 ${WIDE.has(field.type) ? "col-span-2" : "col-span-2 sm:col-span-1"}`}>
                                <dt className="font-mono text-2xs tracking-label text-muted-foreground uppercase">{field.label}</dt>
                                <dd className="min-w-0">
                                    <Value field={field} value={row[field.name]} relations={relations} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}

                <SheetFooter className="mt-0 flex-row justify-end gap-2 border-t px-6 py-4 md:px-8">
                    <SheetClose render={<Button variant="outline" size="lg" />}>Close</SheetClose>
                    <Button size="lg" onClick={onEdit}>
                        <PencilIcon /> Edit
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
