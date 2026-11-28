import { notFound } from "next/navigation";

import { RecordsTable } from "@/components/admin/RecordsTable";
import { SingleRecordForm } from "@/components/admin/SingleRecordForm";
import { delegate, orderByOf, relationOptions, selectOf } from "@/lib/admin/records";
import { getTable } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";

export default async function TablePage({ params }: { params: Promise<{ table: string }> }) {
    await requireUser();
    const table = getTable((await params).table);
    if (!table) notFound();
    // Every field is loaded so the edit modal opens pre-filled without another request.
    const select = selectOf(table, table.fields.map((field) => field.name));

    if (table.single) {
        const row = await delegate(table.key).findUnique({ where: { id: 1 }, select });
        if (!row) notFound();
        return <SingleRecordForm tableKey={table.key} values={row} />;
    }

    const [rows, relations] = await Promise.all([
        delegate(table.key).findMany({ select, orderBy: orderByOf(table) }),
        relationOptions(table),
    ]);
    return <RecordsTable tableKey={table.key} rows={rows} relations={relations} />;
}
