/**
 * Admin login: scrypt password hashes and an HMAC-signed session cookie.
 * Every admin page and server action calls `requireUser()`; the cookie alone
 * is never trusted without checking that the user still exists.
 */
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { db } from "@/lib/db";

const COOKIE = "admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export function hashPassword(password: string): string {
    const salt = randomBytes(16);
    return `${salt.toString("hex")}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
    const [salt, hash] = stored.split(":");
    if (!salt || !hash) return false;
    const expected = Buffer.from(hash, "hex");
    const actual = scryptSync(password, Buffer.from(salt, "hex"), expected.length);
    return timingSafeEqual(actual, expected);
}

function sign(payload: string, secret: string): string {
    return createHmac("sha256", secret).update(payload).digest("base64url");
}

/** Token format: `<userId>.<expiresAtSeconds>.<signature>`. */
export function createToken(userId: number, secret: string, now = Date.now()): string {
    const payload = `${userId}.${Math.floor(now / 1000) + MAX_AGE_SECONDS}`;
    return `${payload}.${sign(payload, secret)}`;
}

/** Returns the user id, or null when the token is forged, malformed or expired. */
export function readToken(token: string, secret: string, now = Date.now()): number | null {
    const [id, expires, signature] = token.split(".");
    if (!id || !expires || !signature) return null;
    const expected = Buffer.from(sign(`${id}.${expires}`, secret));
    const actual = Buffer.from(signature);
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    if (Number(expires) * 1000 < now) return null;
    const userId = Number(id);
    return Number.isInteger(userId) ? userId : null;
}

function secret(): string {
    const value = process.env.AUTH_SECRET;
    if (!value || value.length < 32) throw new Error("AUTH_SECRET is missing or shorter than 32 characters.");
    return value;
}

export async function startSession(userId: number) {
    (await cookies()).set(COOKIE, createToken(userId, secret()), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: MAX_AGE_SECONDS,
    });
}

export async function endSession() {
    (await cookies()).delete(COOKIE);
}

export async function getUser() {
    await connection(); // login state is per request: never prerender it (it reads the clock)
    const token = (await cookies()).get(COOKIE)?.value;
    const userId = token ? readToken(token, secret()) : null;
    if (userId === null) return null;
    return db.user.findUnique({ where: { id: userId }, select: { id: true, email: true, name: true } });
}

export async function requireUser() {
    const user = await getUser();
    if (!user) redirect("/admin/login");
    return user;
}
