"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { RecordForm } from "@/components/admin/RecordForm";
import { pad, PageHeader } from "@/components/admin/page-header";
import { getTable, tables, type TableKey } from "@/lib/admin/tables";

/** One-row tables (Site text): too long for a modal, so the form sits on the page. */
export function SingleRecordForm({ tableKey, values }: { tableKey: TableKey; values: Record<string, unknown> }) {
    const table = getTable(tableKey)!;
    const router = useRouter();

    return (
        <div className="flex flex-col gap-4">
            <PageHeader index={pad(Object.keys(tables).indexOf(tableKey) + 1)} name={table.group} title={table.label} description={table.description} />
            <div className="max-w-3xl border bg-background p-5 md:p-8">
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
            </div>
        </div>
    );
}
