"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { RecordForm } from "@/components/admin/RecordForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { getTable, type TableKey } from "@/lib/admin/tables";

/** One-row tables (Site text): too long for a modal, so the form sits on the page. */
export function SingleRecordForm({ tableKey, values }: { tableKey: TableKey; values: Record<string, unknown> }) {
    const table = getTable(tableKey)!;
    const router = useRouter();

    return (
        <Card className="max-w-3xl">
            <CardHeader>
                <CardTitle>
                    <h1 className="font-heading text-2xl font-bold">{table.label}</h1>
                </CardTitle>
                <CardDescription>{table.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <RecordForm
                    tableKey={tableKey}
                    id="1"
                    fields={table.fields}
                    values={values}
                    relations={{}}
                    onSuccess={() => {
                        toast.success("Saved.");
                        router.refresh();
                    }}
                />
            </CardContent>
        </Card>
    );
}
