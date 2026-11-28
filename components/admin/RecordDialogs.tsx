"use client";

/**
 * The modals used by every table: create/edit form and delete confirmation.
 * Both refresh the page data after a change. Details live in RecordSheet.tsx.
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
import { Button } from "@/components/admin/ui/button";
import { Spinner } from "@/components/admin/ui/spinner";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/admin/ui/dialog";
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
