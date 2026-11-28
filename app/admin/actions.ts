"use server";

import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { delegate, toId } from "@/lib/admin/records";
import { parseRecord } from "@/lib/admin/parse";
import { getTable } from "@/lib/admin/tables";
import { endSession, hashIp, hashPassword, requireUser, startSession, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";
import { Prisma } from "@/lib/generated/prisma/client";

export type FormState = { error?: string; ok?: boolean } | undefined;

// Used when the email is unknown, so a wrong email takes as long as a wrong password.
// Made on first login, not at import: random bytes are not allowed while pages prerender.
let dummyHash: string | undefined;

const LOCKOUT_MINUTES = 15;
const MAX_FAILS_PER_EMAIL = 10;
const MAX_FAILS_PER_IP = 30;

export async function login(_: FormState, form: FormData): Promise<FormState> {
    const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 254);
    const password = String(form.get("password") ?? "");
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const ipHash = hashIp(ip);

    // Lockout: too many recent failures for this email or from this IP stop further guesses.
    // shortcut: an attacker can also lock the real admin out for 15 minutes by failing on purpose; fine for one admin, revisit if that happens
    const since = new Date(Date.now() - LOCKOUT_MINUTES * 60_000);
    const [emailFails, ipFails] = await Promise.all([
        db.loginAttempt.count({ where: { email, createdAt: { gte: since } } }),
        db.loginAttempt.count({ where: { ipHash, createdAt: { gte: since } } }),
    ]);
    if (emailFails >= MAX_FAILS_PER_EMAIL || ipFails >= MAX_FAILS_PER_IP) {
        return { error: `Too many failed attempts. Try again in ${LOCKOUT_MINUTES} minutes.` };
    }

    const user = email ? await db.user.findUnique({ where: { email } }) : null;
    if (!verifyPassword(password, user?.passwordHash ?? (dummyHash ??= hashPassword("dummy-password"))) || !user) {
        await db.loginAttempt.create({ data: { email, ipHash } });
        return { error: "Wrong email or password." };
    }

    await db.loginAttempt.deleteMany({
        where: { OR: [{ email }, { createdAt: { lt: new Date(Date.now() - 24 * 3600_000) } }] },
    });
    await startSession(user.id, user.sessionVersion);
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
    const me = await requireUser();
    const table = getTable(tableKey);
    if (!table) return { error: "Unknown table." };
    if (id === null && (table.single || table.fixed)) return { error: "Rows can't be added to this table." };
    const where = id === null ? null : toId(table, id);
    if (id !== null && !where) return { error: "Invalid row id." };

    const parsed = parseRecord(table, form, id === null);
    const { data } = parsed;
    if (!data) return { error: parsed.error };
    const passwordChanged = typeof data.passwordHash === "string";
    if (passwordChanged) {
        data.passwordHash = hashPassword(data.passwordHash as string);
        // A new password ends every existing session of that user.
        if (where) data.sessionVersion = { increment: 1 };
    }

    try {
        if (where) await delegate(table.key).update({ where, data });
        else await delegate(table.key).create({ data });
    } catch (error) {
        const message = dbErrorMessage(error);
        if (message) return { error: message };
        throw error;
    }

    // Changing your own password would log you out too; start a fresh session instead.
    if (passwordChanged && table.key === "user" && where?.id === me.id) {
        const user = await db.user.findUnique({ where: { id: me.id }, select: { sessionVersion: true } });
        if (user) await startSession(me.id, user.sessionVersion);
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
