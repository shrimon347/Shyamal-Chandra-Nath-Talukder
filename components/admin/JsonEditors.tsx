"use client";

/**
 * Row editors for the article's key facts and body. They keep the rows in state
 * and submit them as JSON in a hidden input; the server checks the shape.
 */
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/admin/ui/native-select";
import { Textarea } from "@/components/admin/ui/textarea";
import type { Block } from "@/lib/admin/parse";

function move<T>(list: T[], index: number, by: number): T[] {
    const target = index + by;
    if (target < 0 || target >= list.length) return list;
    const next = [...list];
    [next[index], next[target]] = [next[target], next[index]];
    return next;
}

function RowButtons({ onUp, onDown, onRemove }: { onUp: () => void; onDown: () => void; onRemove: () => void }) {
    return (
        <div className="flex shrink-0 gap-1">
            <Button type="button" variant="ghost" size="icon-sm" onClick={onUp} aria-label="Move up">
                <ArrowUp />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" onClick={onDown} aria-label="Move down">
                <ArrowDown />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" onClick={onRemove} aria-label="Remove">
                <X />
            </Button>
        </div>
    );
}

type Pair = { label: string; value: string };

export function PairsEditor({ name, initial }: { name: string; initial: Pair[] }) {
    const [rows, setRows] = useState(initial);
    const update = (index: number, patch: Partial<Pair>) =>
        setRows(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));

    return (
        <div className="flex flex-col gap-2">
            <input type="hidden" name={name} value={JSON.stringify(rows)} />
            {rows.map((row, index) => (
                <div key={index} className="flex gap-2">
                    <Input aria-label="Label" placeholder="LABEL" value={row.label} onChange={(e) => update(index, { label: e.target.value })} className="w-40" />
                    <Input aria-label="Value" placeholder="Value" value={row.value} onChange={(e) => update(index, { value: e.target.value })} />
                    <RowButtons
                        onUp={() => setRows(move(rows, index, -1))}
                        onDown={() => setRows(move(rows, index, 1))}
                        onRemove={() => setRows(rows.filter((_, i) => i !== index))}
                    />
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" className="self-start" onClick={() => setRows([...rows, { label: "", value: "" }])}>
                <Plus /> Add fact
            </Button>
        </div>
    );
}

const blockLabels = { h2: "Heading", p: "Paragraph", quote: "Quote", list: "List" } as const;
type BlockType = keyof typeof blockLabels;

/** Lists are edited one item per line. */
function changeType(block: Block, type: BlockType): Block {
    const text = block.type === "list" ? block.items.join("\n") : block.text;
    return type === "list" ? { type, items: text.split("\n") } : { type, text };
}

export function BlocksEditor({ name, initial }: { name: string; initial: Block[] }) {
    const [blocks, setBlocks] = useState(initial);
    const replace = (index: number, block: Block) => setBlocks(blocks.map((b, i) => (i === index ? block : b)));

    return (
        <div className="flex flex-col gap-3">
            <input type="hidden" name={name} value={JSON.stringify(blocks)} />
            {blocks.map((block, index) => (
                <div key={index} className="flex flex-col gap-2 rounded-lg border p-3">
                    <div className="flex items-center justify-between gap-2">
                        <NativeSelect
                            aria-label="Block type"
                            size="sm"
                            value={block.type}
                            onChange={(e) => replace(index, changeType(block, e.target.value as BlockType))}
                        >
                            {Object.entries(blockLabels).map(([value, label]) => (
                                <NativeSelectOption key={value} value={value}>
                                    {label}
                                </NativeSelectOption>
                            ))}
                        </NativeSelect>
                        <RowButtons
                            onUp={() => setBlocks(move(blocks, index, -1))}
                            onDown={() => setBlocks(move(blocks, index, 1))}
                            onRemove={() => setBlocks(blocks.filter((_, i) => i !== index))}
                        />
                    </div>
                    {block.type === "list" ? (
                        <Textarea
                            aria-label="List items, one per line"
                            placeholder="One item per line"
                            value={block.items.join("\n")}
                            onChange={(e) => replace(index, { type: "list", items: e.target.value.split("\n") })}
                        />
                    ) : block.type === "h2" ? (
                        <Input aria-label="Heading" value={block.text} onChange={(e) => replace(index, { type: "h2", text: e.target.value })} />
                    ) : (
                        <Textarea aria-label={blockLabels[block.type]} value={block.text} onChange={(e) => replace(index, { type: block.type, text: e.target.value })} />
                    )}
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" className="self-start" onClick={() => setBlocks([...blocks, { type: "p", text: "" }])}>
                <Plus /> Add block
            </Button>
        </div>
    );
}
