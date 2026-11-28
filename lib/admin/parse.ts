/**
 * Turns a submitted admin form into Prisma data, checking every field against
 * its type in `tables.ts`. Fields not in the config are ignored, so a forged
 * form cannot write other columns.
 */
import type { Field, Table } from "./tables";

type Data = Record<string, unknown>;
export type ParseResult = { data: Data; error?: undefined } | { data?: undefined; error: string };

export type Block = { type: "p" | "h2" | "quote"; text: string } | { type: "list"; items: string[] };

const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

function parseJson(raw: string): unknown {
    try {
        return JSON.parse(raw);
    } catch {
        return undefined;
    }
}

function parseBlocks(value: unknown): Block[] | null {
    if (!Array.isArray(value)) return null;
    const blocks: Block[] = [];
    for (const block of value) {
        if (block?.type === "list") {
            const items = Array.isArray(block.items) ? block.items.filter(isText).map((item: string) => item.trim()) : [];
            if (items.length === 0) return null;
            blocks.push({ type: "list", items });
        } else if (["p", "h2", "quote"].includes(block?.type) && isText(block.text)) {
            blocks.push({ type: block.type, text: block.text.trim() });
        } else {
            return null;
        }
    }
    return blocks;
}

function parsePairs(value: unknown): { label: string; value: string }[] | null {
    if (!Array.isArray(value)) return null;
    const pairs = value.map((pair) => ({ label: pair?.label, value: pair?.value }));
    return pairs.every((pair) => isText(pair.label) && isText(pair.value))
        ? pairs.map((pair) => ({ label: pair.label.trim(), value: pair.value.trim() }))
        : null;
}

/** Returns [column, value], or an error message for the admin. */
function parseField(field: Field, form: FormData, isCreate: boolean): [string, unknown] | string | null {
    const raw = form.get(field.name);
    const text = typeof raw === "string" ? raw.trim() : "";
    const missing = `${field.label} is required.`;

    switch (field.type) {
        case "checkbox":
            return [field.name, raw !== null];
        case "password":
            if (!text) return isCreate ? missing : null; // empty on edit keeps the current password
            return text.length < 8 ? "Password must be at least 8 characters." : ["passwordHash", text];
        case "number": {
            const number = Number(text);
            return text !== "" && Number.isInteger(number) ? [field.name, number] : `${field.label} must be a whole number.`;
        }
        case "relation": {
            const id = Number(text);
            return Number.isInteger(id) && id > 0 ? [field.name, id] : missing;
        }
        case "tags":
            return [field.name, text.split(",").map((tag) => tag.trim()).filter(Boolean)];
        case "pairs": {
            const pairs = parsePairs(parseJson(text || "[]"));
            return pairs ? [field.name, pairs] : `Every ${field.label.toLowerCase()} row needs a label and a value.`;
        }
        case "blocks": {
            const blocks = parseBlocks(parseJson(text || "[]"));
            return blocks ? [field.name, blocks] : `Every ${field.label.toLowerCase()} block needs text.`;
        }
    }

    if (!text) return field.optional ? [field.name, null] : missing;

    switch (field.type) {
        case "select":
            return field.options?.includes(text) ? [field.name, text] : `Pick a valid ${field.label.toLowerCase()}.`;
        case "email":
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) ? [field.name, text.toLowerCase()] : "Enter a valid email.";
        case "url":
            return /^https?:\/\/\S+$/.test(text) ? [field.name, text] : `${field.label} must start with http:// or https://.`;
        case "slug":
            return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(text) ? [field.name, text] : `${field.label}: use lowercase letters, numbers and dashes.`;
        default:
            return [field.name, text];
    }
}

/** `passwordHash` comes back as the plain password; the caller hashes it. */
export function parseRecord(table: Table, form: FormData, isCreate: boolean): ParseResult {
    const data: Data = {};
    for (const field of table.fields) {
        const result = parseField(field, form, isCreate);
        if (typeof result === "string") return { error: result };
        if (result) data[result[0]] = result[1];
    }
    return { data };
}
