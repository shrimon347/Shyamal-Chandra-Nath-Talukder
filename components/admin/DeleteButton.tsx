"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { deleteRecord } from "@/app/admin/actions";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/admin/ui/alert-dialog";
import { Button } from "@/components/admin/ui/button";

export function DeleteButton({ table, id, label }: { table: string; id: string; label: string }) {
    const [pending, startTransition] = useTransition();
    const [error, setError] = useState<string>();
    const [open, setOpen] = useState(false);
    const router = useRouter();

    const confirm = () =>
        startTransition(async () => {
            const result = await deleteRecord(table, id);
            setOpen(false);
            setError(result?.error);
            router.refresh();
        });

    return (
        <span className="inline-flex items-center gap-2">
            {error && <span className="text-xs text-destructive">{error}</span>}
            <AlertDialog open={open} onOpenChange={setOpen}>
                <AlertDialogTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Delete ${label}`} disabled={pending} />}>
                    <Trash2 />
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete “{label}”?</AlertDialogTitle>
                        <AlertDialogDescription>It disappears from the site right away. This can’t be undone.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction variant="destructive" onClick={confirm} disabled={pending}>
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </span>
    );
}
