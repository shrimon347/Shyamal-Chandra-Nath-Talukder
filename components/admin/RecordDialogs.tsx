"use client";

/**
 * The modals used by every table: create/edit form, read-only details and
 * delete confirmation. All three refresh the page data after a change.
 */
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteRecord } from "@/app/admin/actions";
import { RecordForm, type Relations } from "@/components/admin/RecordForm";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/admin/ui/alert-dialog";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Spinner } from "@/components/admin/ui/spinner";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/admin/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/admin/ui/sheet";
import type { Block } from "@/lib/admin/parse";
import type { Table, TableKey } from "@/lib/admin/tables";

type Row = Record<string, unknown>;
type Common = { table: Table & { key: TableKey }; open: boolean; onOpenChange: (open: boolean) => void };

export function RecordDialog({
    table,
    open,
    onOpenChange,
    id,
    values,
    relations,
}: Common & { id: string | null; values: Row; relations: Relations }) {
    const router = useRouter();
    const isNew = id === null;
    const singular = table.label.toLowerCase();

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="flex max-h-[90dvh] flex-col gap-5 p-6 sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>{isNew ? `Add to ${singular}` : `Edit ${singular}`}</DialogTitle>
                    <DialogDescription>{table.description}</DialogDescription>
                </DialogHeader>
                {open && (
                    <RecordForm
                        key={id ?? "new"}
                        tableKey={table.key}
                        id={id}
                        fields={table.fields}
                        values={values}
                        relations={relations}
                        scroll
                        onSuccess={() => {
                            onOpenChange(false);
                            toast.success(isNew ? "Added." : "Changes saved.");
                            router.refresh();
                        }}
                        actions={<DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}

function DetailValue({ value, relation }: { value: unknown; relation?: { value: number; label: string }[] }) {
    if (relation) return <>{relation.find((option) => option.value === value)?.label ?? "—"}</>;
    if (typeof value === "boolean") return value ? <Badge>Yes</Badge> : <Badge variant="outline">No</Badge>;
    if (value == null || value === "") return <span className="text-muted-foreground">—</span>;
    if (Array.isArray(value)) {
        if (value.every((item) => typeof item === "string")) {
            return (
                <div className="flex flex-wrap gap-1">
                    {value.map((tag) => (
                        <Badge key={tag} variant="secondary">
                            {tag}
                        </Badge>
                    ))}
                </div>
            );
        }
        return (
            <ul className="flex flex-col gap-1.5">
                {(value as (Block | { label: string; value: string })[]).map((item, index) => (
                    <li key={index} className="text-sm">
                        {"label" in item ? (
                            <>
                                <span className="font-medium">{item.label}:</span> {item.value}
                            </>
                        ) : (
                            <>
                                <Badge variant="outline" className="mr-2">
                                    {item.type}
                                </Badge>
                                {item.type === "list" ? item.items.join(" · ") : item.text}
                            </>
                        )}
                    </li>
                ))}
            </ul>
        );
    }
    return <span className="whitespace-pre-wrap">{String(value)}</span>;
}

export function RecordSheet({ table, open, onOpenChange, row, relations }: Common & { row: Row | null; relations: Relations }) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
                <SheetHeader>
                    <SheetTitle>{table.label}</SheetTitle>
                    <SheetDescription>{table.description}</SheetDescription>
                </SheetHeader>
                {row && (
                    <dl className="flex flex-col gap-4 px-4 pb-6">
                        {table.fields
                            .filter((field) => field.type !== "password")
                            .map((field) => (
                                <div key={field.name} className="flex flex-col gap-1">
                                    <dt className="text-xs font-medium text-muted-foreground">{field.label}</dt>
                                    <dd className="text-sm">
                                        <DetailValue value={row[field.name]} relation={relations[field.name]} />
                                    </dd>
                                </div>
                            ))}
                    </dl>
                )}
            </SheetContent>
        </Sheet>
    );
}

export function DeleteDialog({ table, open, onOpenChange, id, label }: Common & { id: string | null; label: string }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();

    const confirm = () =>
        startTransition(async () => {
            if (id === null) return;
            const result = await deleteRecord(table.key, id);
            if (result?.error) {
                toast.error(result.error);
                return;
            }
            onOpenChange(false);
            toast.success(`Deleted “${label}”.`);
            router.refresh();
        });

    return (
        <AlertDialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete “{label}”?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This removes it from {table.label.toLowerCase()} and from the live site right away. It can’t be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
                    <Button variant="destructive" onClick={confirm} disabled={pending}>
                        {pending ? (
                            <>
                                <Spinner /> Deleting…
                            </>
                        ) : (
                            "Delete"
                        )}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
