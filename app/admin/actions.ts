"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { delegate, toId } from "@/lib/admin/records";
import { parseRecord } from "@/lib/admin/parse";
import { getTable } from "@/lib/admin/tables";
import { endSession, hashPassword, requireUser, startSession, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";
import { Prisma } from "@/lib/generated/prisma/client";

export type FormState = { error?: string; ok?: boolean } | undefined;

// Used when the email is unknown, so a wrong email takes as long as a wrong password.
// Made on first login, not at import: random bytes are not allowed while pages prerender.
let dummyHash: string | undefined;

export async function login(_: FormState, form: FormData): Promise<FormState> {
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    const user = email ? await db.user.findUnique({ where: { email } }) : null;
    // shortcut: no login rate limit, add one if the site starts seeing brute-force attempts
    if (!verifyPassword(password, user?.passwordHash ?? (dummyHash ??= hashPassword("dummy-password"))) || !user) {
        return { error: "Wrong email or password." };
    }
    await startSession(user.id);
    redirect("/admin");
}

export async function logout() {
    await endSession();
    redirect("/admin/login");
}

function dbErrorMessage(error: unknown): string | null {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return null;
    if (error.code === "P2002") return "That value is already used by another row (for example the same email or URL name).";
    if (error.code === "P2003") return "Pick a valid linked row.";
    if (error.code === "P2025") return "This row no longer exists.";
    return null;
}

/** `id` is null when creating a row. Both bound args come from the client, so both are checked. */
export async function saveRecord(tableKey: string, id: string | null, _: FormState, form: FormData): Promise<FormState> {
    await requireUser();
    const table = getTable(tableKey);
    if (!table) return { error: "Unknown table." };
    if (id === null && (table.single || table.fixed)) return { error: "Rows can't be added to this table." };
    const where = id === null ? null : toId(table, id);
    if (id !== null && !where) return { error: "Invalid row id." };

    const parsed = parseRecord(table, form, id === null);
    const { data } = parsed;
    if (!data) return { error: parsed.error };
    if (typeof data.passwordHash === "string") data.passwordHash = hashPassword(data.passwordHash);

    try {
        if (where) await delegate(table.key).update({ where, data });
        else await delegate(table.key).create({ data });
    } catch (error) {
        const message = dbErrorMessage(error);
        if (message) return { error: message };
        throw error;
    }

    updateTag("content");
    return { ok: true };
}

export async function deleteRecord(tableKey: string, id: string): Promise<FormState> {
    const me = await requireUser();
    const table = getTable(tableKey);
    if (!table || table.single || table.fixed) return { error: "Rows can't be deleted from this table." };
    const where = toId(table, id);
    if (!where) return { error: "Invalid row id." };

    if (table.key === "user") {
        if (where.id === me.id) return { error: "You can't delete your own account." };
        if ((await db.user.count()) <= 1) return { error: "The last admin can't be deleted." };
    }

    try {
        await delegate(table.key).delete({ where });
    } catch (error) {
        const message = dbErrorMessage(error);
        if (message) return { error: message };
        throw error;
    }

    updateTag("content");
    return { ok: true };
}
