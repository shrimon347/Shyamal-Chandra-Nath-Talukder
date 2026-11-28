import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Pencil, Plus } from "lucide-react";

import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge } from "@/components/admin/ui/badge";
import { buttonVariants } from "@/components/admin/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";
import { delegate, idFieldOf, listHref, orderByOf, relationOptions, selectOf } from "@/lib/admin/records";
import { getTable } from "@/lib/admin/tables";
import { requireUser } from "@/lib/auth";

function show(value: unknown) {
    if (typeof value === "boolean") return value ? <Badge>Yes</Badge> : <Badge variant="outline">No</Badge>;
    return String(value ?? "");
}

export default async function TablePage({ params }: { params: Promise<{ table: string }> }) {
    await requireUser();
    const table = getTable((await params).table);
    if (!table) notFound();
    if (table.single) redirect(listHref(table));

    const idField = idFieldOf(table);
    const [rows, relations] = await Promise.all([
        delegate(table.key).findMany({ select: selectOf(table, table.columns), orderBy: orderByOf(table) }),
        relationOptions(table),
    ]);
    const label = (name: string) => table.fields.find((field) => field.name === name)?.label ?? name;
    const cell = (name: string, value: unknown) =>
        relations[name] ? relations[name].find((option) => option.value === value)?.label : show(value);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold">{table.label}</h1>
                {!table.fixed && (
                    <Link href={`/admin/${table.key}/new`} className={buttonVariants()}>
                        <Plus /> Add
                    </Link>
                )}
            </div>
            <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            {table.columns.map((name) => (
                                <TableHead key={name}>{label(name)}</TableHead>
                            ))}
                            <TableHead className="w-24 text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rows.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={table.columns.length + 1} className="text-center text-muted-foreground">
                                    Nothing here yet.
                                </TableCell>
                            </TableRow>
                        )}
                        {rows.map((row) => {
                            const id = String(row[idField]);
                            const name = String(row[table.columns.find((c) => c !== "order" && c !== "employerId") ?? idField]);
                            return (
                                <TableRow key={id}>
                                    {table.columns.map((column) => (
                                        <TableCell key={column} className="max-w-80 truncate">
                                            {cell(column, row[column])}
                                        </TableCell>
                                    ))}
                                    <TableCell className="text-right">
                                        <div className="inline-flex items-center gap-1">
                                            <Link
                                                href={`/admin/${table.key}/${encodeURIComponent(id)}`}
                                                aria-label={`Edit ${name}`}
                                                className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
                                            >
                                                <Pencil />
                                            </Link>
                                            {!table.fixed && <DeleteButton table={table.key} id={id} label={name} />}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
