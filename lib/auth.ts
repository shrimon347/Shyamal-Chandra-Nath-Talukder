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

/**
 * Token format: `<userId>.<sessionVersion>.<expiresAtSeconds>.<signature>`.
 * The version must match the user's current one, so a password change ends old sessions.
 */
export function createToken(userId: number, version: number, secret: string, now = Date.now()): string {
    const payload = `${userId}.${version}.${Math.floor(now / 1000) + MAX_AGE_SECONDS}`;
    return `${payload}.${sign(payload, secret)}`;
}

/** Returns the user id and session version, or null when the token is forged, malformed or expired. */
export function readToken(token: string, secret: string, now = Date.now()): { userId: number; version: number } | null {
    const [id, version, expires, signature] = token.split(".");
    if (!id || !version || !expires || !signature) return null;
    const expected = Buffer.from(sign(`${id}.${version}.${expires}`, secret));
    const actual = Buffer.from(signature);
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    if (Number(expires) * 1000 < now) return null;
    const userId = Number(id);
    const sessionVersion = Number(version);
    return Number.isInteger(userId) && Number.isInteger(sessionVersion) ? { userId, version: sessionVersion } : null;
}

/** Keyed hash of an IP address: lets the login lockout count per IP without storing the IP. */
export function hashIp(ip: string): string {
    return createHmac("sha256", secret()).update(`ip:${ip}`).digest("base64url");
}

function secret(): string {
    const value = process.env.AUTH_SECRET;
    if (!value || value.length < 32) throw new Error("AUTH_SECRET is missing or shorter than 32 characters.");
    return value;
}

export async function startSession(userId: number, version: number) {
    (await cookies()).set(COOKIE, createToken(userId, version, secret()), {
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
    const session = token ? readToken(token, secret()) : null;
    if (!session) return null;
    const user = await db.user.findUnique({
        where: { id: session.userId },
        select: { id: true, email: true, name: true, sessionVersion: true },
    });
    // A changed password bumps the version, which ends every older session.
    if (!user || user.sessionVersion !== session.version) return null;
    return { id: user.id, email: user.email, name: user.name };
}

export async function requireUser() {
    const user = await getUser();
    if (!user) redirect("/admin/login");
    return user;
}
