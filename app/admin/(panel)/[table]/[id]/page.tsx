import { notFound } from "next/navigation";

import { saveRecord } from "@/app/admin/actions";
import { RecordForm } from "@/components/admin/RecordForm";
import { delegate, listHref, relationOptions, selectOf, toId } from "@/lib/admin/records";
import { getTable } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";

export default async function EditPage({ params }: { params: Promise<{ table: string; id: string }> }) {
    await requireUser();
    const { table: key, id: rawId } = await params;
    const table = getTable(key);
    if (!table) notFound();

    const isNew = rawId === "new";
    if (isNew && (table.single || table.fixed)) notFound();
    const id = decodeURIComponent(rawId);
    const where = isNew ? null : toId(table, id);
    if (!isNew && !where) notFound();

    const names = table.fields.map((field) => field.name);
    const [row, relations, count] = await Promise.all([
        where ? delegate(table.key).findUnique({ where, select: selectOf(table, names) }) : null,
        relationOptions(table),
        isNew ? delegate(table.key).count() : 0,
    ]);
    if (!isNew && !row) notFound();

    // New rows go to the end of the list.
    const values = row ?? (table.ordered === false ? {} : { order: count + 1 });

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold">
                {isNew ? "Add" : "Edit"} · {table.label}
            </h1>
            <RecordForm
                fields={table.fields}
                values={values}
                relations={relations}
                action={saveRecord.bind(null, table.key, isNew ? null : id)}
                cancelHref={listHref(table)}
            />
        </div>
    );
}
