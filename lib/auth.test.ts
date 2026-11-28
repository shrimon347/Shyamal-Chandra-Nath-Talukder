import assert from "node:assert/strict";
import { test } from "node:test";

import { createToken, hashPassword, readToken, verifyPassword } from "./auth";

const secret = "x".repeat(32);

test("password hash accepts the right password only", () => {
    const stored = hashPassword("correct horse");
    assert.equal(verifyPassword("correct horse", stored), true);
    assert.equal(verifyPassword("wrong horse", stored), false);
    assert.equal(verifyPassword("correct horse", "garbage"), false);
});

test("session token round-trips and rejects tampering and expiry", () => {
    const token = createToken(7, 2, secret);
    assert.deepEqual(readToken(token, secret), { userId: 7, version: 2 });
    assert.equal(readToken(token.replace(/^7\./, "1."), secret), null, "changed user id");
    assert.equal(readToken(token.replace(/^7\.2\./, "7.3."), secret), null, "changed session version");
    assert.equal(readToken(token, "y".repeat(32)), null, "other secret");
    assert.equal(readToken("7.2.9999999999", secret), null, "no signature");
    assert.equal(readToken(token, secret, Date.now() + 8 * 24 * 3600 * 1000), null, "expired");
});
