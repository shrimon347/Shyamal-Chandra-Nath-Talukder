"use client";

/**
 * Management page for one table: header with the Add button, search and filter,
 * a sortable, paginated data table with row actions, and the CRUD modals.
 */
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
    type ColumnDef,
    type ColumnFiltersState,
    type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDownIcon, EyeIcon, MoreHorizontalIcon, PencilIcon, PlusIcon, SearchIcon, Trash2Icon } from "lucide-react";
import { useMemo, useState } from "react";

import { pad, PageHeader } from "@/components/admin/page-header";
import { DeleteDialog, RecordDialog } from "@/components/admin/RecordDialogs";
import { RecordSheet } from "@/components/admin/RecordSheet";
import type { Relations } from "@/components/admin/RecordForm";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";
import { Input } from "@/components/admin/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/admin/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";
import { getTable, tables, type TableKey } from "@/lib/admin/tables";

type Row = Record<string, unknown>;
type Modal = { kind: "create" | "edit" | "view" | "delete"; row: Row | null };

const PAGE_SIZE = 10;

export function RecordsTable({ tableKey, rows, relations }: { tableKey: TableKey; rows: Row[]; relations: Relations }) {
    const table = getTable(tableKey)!;
    const idField = table.idField ?? "id";
    const [modal, setModal] = useState<Modal | null>(null);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = useState("");

    const fieldOf = (name: string) => table.fields.find((field) => field.name === name);
    // Text shown for a cell; also what search, filter and sort use.
    const textOf = (name: string, value: unknown) =>
        relations[name] ? (relations[name].find((option) => option.value === value)?.label ?? "") : typeof value === "boolean" ? (value ? "Yes" : "No") : String(value ?? "");
    const nameOf = (row: Row) => String(row[table.columns.find((c) => c !== "order" && c !== "employerId") ?? idField] ?? "");

    // The first dropdown-type column gets a filter (e.g. article type, employer, colour).
    const filterColumn = table.columns.find((name) => ["select", "relation"].includes(fieldOf(name)?.type ?? ""));
    const filterOptions = filterColumn
        ? (relations[filterColumn]?.map((option) => option.label) ?? fieldOf(filterColumn)?.options ?? [])
        : [];

    const columns = useMemo<ColumnDef<Row>[]>(
        () => [
            ...table.columns.map<ColumnDef<Row>>((name) => ({
                id: name,
                accessorFn: (row) => textOf(name, row[name]),
                sortingFn: fieldOf(name)?.type === "number" ? (a, b) => Number(a.original[name]) - Number(b.original[name]) : "alphanumeric",
                filterFn: "equalsString",
                header: ({ column }) => (
                    <Button variant="ghost" size="sm" className="-ml-2.5" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                        {fieldOf(name)?.label ?? name}
                        <ArrowUpDownIcon />
                    </Button>
                ),
                cell: ({ row }) => {
                    const value = row.original[name];
                    if (typeof value === "boolean") return value ? <Badge>Yes</Badge> : <Badge variant="outline">No</Badge>;
                    if (fieldOf(name)?.type === "select") return <Badge variant="secondary">{String(value)}</Badge>;
                    return <span className="block max-w-80 truncate">{textOf(name, value)}</span>;
                },
            })),
            {
                id: "actions",
                enableSorting: false,
                header: () => <span className="sr-only">Actions</span>,
                cell: ({ row }) => (
                    <DropdownMenu>
                        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${nameOf(row.original)}`} />}>
                            <MoreHorizontalIcon />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setModal({ kind: "view", row: row.original })}>
                                <EyeIcon /> View
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setModal({ kind: "edit", row: row.original })}>
                                <PencilIcon /> Edit
                            </DropdownMenuItem>
                            {!table.fixed && (
                                <>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem variant="destructive" onClick={() => setModal({ kind: "delete", row: row.original })}>
                                        <Trash2Icon /> Delete
                                    </DropdownMenuItem>
                                </>
                            )}
                        </DropdownMenuContent>
                    </DropdownMenu>
                ),
            },
        ],
        // the config and relations come from the server and do not change while the page is open
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [tableKey, relations],
    );

    const data = useReactTable({
        data: rows,
        columns,
        state: { sorting, columnFilters, globalFilter },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onGlobalFilterChange: setGlobalFilter,
        globalFilterFn: "includesString",
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize: PAGE_SIZE } },
    });

    const close = (open: boolean) => !open && setModal(null);
    const modalRow = modal?.row ?? null;
    const modalId = modalRow ? String(modalRow[idField]) : null;
    // New rows go to the end of the list.
    const newValues = table.ordered === false ? {} : { order: rows.length + 1 };

    return (
        <div className="flex flex-col gap-4">
            <PageHeader
                index={pad(Object.keys(tables).indexOf(tableKey) + 1)}
                name={table.group}
                title={table.label}
                description={table.description}
                action={
                    !table.fixed && (
                        <Button size="lg" onClick={() => setModal({ kind: "create", row: null })}>
                            <PlusIcon /> Add new
                        </Button>
                    )
                }
            />

            <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-64">
                    <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        aria-label="Search"
                        placeholder="Search…"
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className="pl-8"
                    />
                </div>
                {filterColumn && (
                    <NativeSelect
                        aria-label={`Filter by ${fieldOf(filterColumn)?.label}`}
                        value={(data.getColumn(filterColumn)?.getFilterValue() as string) ?? ""}
                        onChange={(e) => data.getColumn(filterColumn)?.setFilterValue(e.target.value || undefined)}
                    >
                        <NativeSelectOption value="">All {fieldOf(filterColumn)?.label.toLowerCase()}</NativeSelectOption>
                        {filterOptions.map((option) => (
                            <NativeSelectOption key={option} value={option}>
                                {option}
                            </NativeSelectOption>
                        ))}
                    </NativeSelect>
                )}
            </div>

            <div className="border bg-background">
                <Table>
                    <TableHeader>
                        {data.getHeaderGroups().map((group) => (
                            <TableRow key={group.id}>
                                {group.headers.map((header) => (
                                    <TableHead key={header.id} className={header.id === "actions" ? "w-12" : undefined}>
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {data.getRowModel().rows.length ? (
                            data.getRowModel().rows.map((row) => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                                    {rows.length ? "No results match your search." : "Nothing here yet. Use “Add new” to create the first row."}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-label text-muted-foreground uppercase">
                <span>
                    {pad(data.getFilteredRowModel().rows.length)} of {pad(rows.length)} rows
                </span>
                <div className="flex items-center gap-2">
                    <span>
                        Page {data.getState().pagination.pageIndex + 1} of {Math.max(data.getPageCount(), 1)}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => data.previousPage()} disabled={!data.getCanPreviousPage()}>
                        Previous
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => data.nextPage()} disabled={!data.getCanNextPage()}>
                        Next
                    </Button>
                </div>
            </div>

            <RecordDialog
                table={table}
                open={modal?.kind === "create" || modal?.kind === "edit"}
                onOpenChange={close}
                id={modal?.kind === "edit" ? modalId : null}
                values={modal?.kind === "edit" && modalRow ? modalRow : newValues}
                relations={relations}
            />
            <RecordSheet
                table={table}
                open={modal?.kind === "view"}
                onOpenChange={close}
                row={modalRow}
                relations={relations}
                name={modalRow ? nameOf(modalRow) : ""}
                index={pad(Object.keys(tables).indexOf(tableKey) + 1)}
                onEdit={() => setModal({ kind: "edit", row: modalRow })}
            />
            <DeleteDialog
                table={table}
                open={modal?.kind === "delete"}
                onOpenChange={close}
                id={modalId}
                label={modalRow ? nameOf(modalRow) : ""}
            />
        </div>
    );
}
