import assert from "node:assert/strict";
import { test } from "node:test";

import { parseRecord } from "./parse";
import { tables } from "./tables";

const form = (values: Record<string, string>) => {
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) data.set(key, value);
    return data;
};

const article = {
    kind: "blog",
    slug: "my-post",
    order: "1",
    meta: "M",
    title: "T",
    excerpt: "E",
    details: JSON.stringify([{ label: "TOPIC", value: "Trade" }]),
    tags: "TRADE, , BEPZA ",
    body: JSON.stringify([{ type: "h2", text: "Intro" }, { type: "list", items: ["a", ""] }]),
};

test("valid article parses, cleans tags and list items", () => {
    const { data, error } = parseRecord(tables.article, form(article), true);
    assert.equal(error, undefined);
    assert.deepEqual(data?.tags, ["TRADE", "BEPZA"]);
    assert.deepEqual(data?.body, [{ type: "h2", text: "Intro" }, { type: "list", items: ["a"] }]);
    assert.equal(data?.published, false, "unchecked checkbox is false");
});

test("bad input is rejected", () => {
    assert.ok(parseRecord(tables.article, form({ ...article, slug: "Bad Slug" }), true).error);
    assert.ok(parseRecord(tables.article, form({ ...article, kind: "news" }), true).error);
    assert.ok(parseRecord(tables.article, form({ ...article, body: '[{"type":"script","text":"x"}]' }), true).error);
    assert.ok(parseRecord(tables.article, form({ ...article, body: "not json" }), true).error);
    assert.ok(parseRecord(tables.article, form({ ...article, order: "1.5" }), true).error);
    assert.ok(parseRecord(tables.article, form({ ...article, title: "  " }), true).error);
});

test("columns outside the config are never written", () => {
    const { data } = parseRecord(tables.skill, form({ order: "1", name: "X", id: "99" }), true);
    assert.deepEqual(data, { order: 1, name: "X" });
});

test("password: required on create, optional on edit, min length", () => {
    const user = { name: "A", email: "A@B.co" };
    assert.ok(parseRecord(tables.user, form(user), true).error);
    assert.deepEqual(parseRecord(tables.user, form(user), false).data, { name: "A", email: "a@b.co" });
    assert.ok(parseRecord(tables.user, form({ ...user, password: "short" }), false).error);
    assert.equal(parseRecord(tables.user, form({ ...user, password: "longenough" }), true).data?.passwordHash, "longenough");
});
