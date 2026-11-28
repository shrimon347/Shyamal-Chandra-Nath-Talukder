/**
 * Creates the first admin (or resets an existing admin's password).
 * Usage: npm run admin:create -- <email> <password> [name]
 */
import "dotenv/config";

import { hashPassword } from "../lib/auth";
import { db } from "../lib/db";

async function main() {
    const [email, password, name = "Admin"] = process.argv.slice(2);
    if (!email || !password) throw new Error("Usage: npm run admin:create -- <email> <password> [name]");
    if (password.length < 8) throw new Error("Password must be at least 8 characters.");

    const passwordHash = hashPassword(password);
    const user = await db.user.upsert({
        where: { email: email.toLowerCase() },
        // A reset password also ends every existing session.
        update: { passwordHash, sessionVersion: { increment: 1 } },
        create: { email: email.toLowerCase(), name, passwordHash },
    });
    console.log(`Admin ready: ${user.email}`);
}

main()
    .catch((error) => {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    })
    .finally(() => db.$disconnect());
