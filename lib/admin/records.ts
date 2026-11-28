/** Generic reads for the admin pages and actions, driven by `tables.ts`. */
import { db } from "@/lib/db";

import type { Table, TableKey } from "./tables";

type Delegate = {
    findMany(args: object): Promise<Record<string, unknown>[]>;
    findUnique(args: object): Promise<Record<string, unknown> | null>;
    count(): Promise<number>;
    create(args: object): Promise<unknown>;
    update(args: object): Promise<unknown>;
    delete(args: object): Promise<unknown>;
};

/** Loosely typed on purpose: one code path serves all tables, and `parseRecord` checks the data. */
export function delegate(key: TableKey): Delegate {
    return (db as unknown as Record<TableKey, Delegate>)[key];
}

export function idFieldOf(table: Table): "id" | "key" {
    return table.idField ?? "id";
}

/** Prisma `where` for a row id from the URL, or null when it is not a valid id. */
export function toId(table: Table, raw: string): Record<string, number | string> | null {
    if (table.idKind === "string") return raw ? { [idFieldOf(table)]: raw } : null;
    const id = Number(raw);
    return Number.isInteger(id) && id > 0 ? { [idFieldOf(table)]: id } : null;
}

export function listHref(table: Table & { key: TableKey }): string {
    return table.single ? `/admin/${table.key}/1` : `/admin/${table.key}`;
}

/** Only the configured columns: never `passwordHash`. */
export function selectOf(table: Table, names: string[]): Record<string, true> {
    const select: Record<string, true> = { [idFieldOf(table)]: true };
    for (const name of names) if (table.fields.find((field) => field.name === name)?.type !== "password") select[name] = true;
    return select;
}

export function orderByOf(table: Table & { key: TableKey }) {
    if (table.key === "role") return [{ employerId: "asc" }, { order: "asc" }];
    if (table.key === "article") return [{ kind: "asc" }, { order: "asc" }];
    return table.ordered === false ? [{ [idFieldOf(table)]: "asc" }] : [{ order: "asc" }];
}

/** id → label maps for every relation field, e.g. employer id → "IIFC". */
export async function relationOptions(table: Table) {
    const options: Record<string, { value: number; label: string }[]> = {};
    for (const field of table.fields) {
        if (!field.relation) continue;
        const rows = await delegate(field.relation.table as TableKey).findMany({ select: { id: true, [field.relation.labelField]: true } });
        options[field.name] = rows.map((row) => ({ value: row.id as number, label: String(row[field.relation!.labelField]) }));
    }
    return options;
}
