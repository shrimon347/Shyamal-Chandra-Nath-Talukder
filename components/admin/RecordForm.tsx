"use client";

import Link from "next/link";
import { useActionState } from "react";

import type { FormState } from "@/app/admin/actions";
import { BlocksEditor, PairsEditor } from "@/components/admin/JsonEditors";
import { Button, buttonVariants } from "@/components/admin/ui/button";
import { Checkbox } from "@/components/admin/ui/checkbox";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/admin/ui/native-select";
import { Textarea } from "@/components/admin/ui/textarea";
import type { Block } from "@/lib/admin/parse";
import type { Field } from "@/lib/admin/tables";

type Props = {
    fields: Field[];
    values: Record<string, unknown>;
    relations: Record<string, { value: number; label: string }[]>;
    action: (state: FormState, form: FormData) => Promise<FormState>;
    cancelHref: string;
};

function FieldInput({ field, value, relations }: { field: Field; value: unknown; relations: Props["relations"] }) {
    const id = `field-${field.name}`;
    const text = value == null ? "" : String(value);

    switch (field.type) {
        case "textarea":
            return <Textarea id={id} name={field.name} defaultValue={text} rows={field.name === "aboutBody" ? 10 : 4} required={!field.optional} />;
        case "number":
            return <Input id={id} name={field.name} type="number" step={1} defaultValue={text} required />;
        case "email":
        case "url":
        case "password":
            return (
                <Input
                    id={id}
                    name={field.name}
                    type={field.type}
                    defaultValue={field.type === "password" ? undefined : text}
                    autoComplete={field.type === "password" ? "new-password" : undefined}
                    required={!field.optional && field.type !== "password"}
                />
            );
        case "select":
            return (
                <NativeSelect id={id} name={field.name} defaultValue={text || field.options?.[0]} className="w-full">
                    {field.options?.map((option) => (
                        <NativeSelectOption key={option} value={option}>
                            {option}
                        </NativeSelectOption>
                    ))}
                </NativeSelect>
            );
        case "relation":
            return (
                <NativeSelect id={id} name={field.name} defaultValue={text} required className="w-full">
                    <NativeSelectOption value="" disabled>
                        Choose…
                    </NativeSelectOption>
                    {relations[field.name]?.map((option) => (
                        <NativeSelectOption key={option.value} value={option.value}>
                            {option.label}
                        </NativeSelectOption>
                    ))}
                </NativeSelect>
            );
        case "tags":
            return <Input id={id} name={field.name} defaultValue={Array.isArray(value) ? value.join(", ") : ""} />;
        case "pairs":
            return <PairsEditor name={field.name} initial={(value as { label: string; value: string }[]) ?? []} />;
        case "blocks":
            return <BlocksEditor name={field.name} initial={(value as Block[]) ?? []} />;
        default:
            return <Input id={id} name={field.name} defaultValue={text} required={!field.optional} />;
    }
}

export function RecordForm({ fields, values, relations, action, cancelHref }: Props) {
    const [state, formAction, pending] = useActionState(action, undefined);

    return (
        <form action={formAction} className="flex max-w-3xl flex-col gap-6">
            {fields.map((field) =>
                field.type === "checkbox" ? (
                    <div key={field.name} className="flex items-center gap-2">
                        <Checkbox id={`field-${field.name}`} name={field.name} defaultChecked={Boolean(values[field.name])} />
                        <Label htmlFor={`field-${field.name}`}>{field.label}</Label>
                    </div>
                ) : (
                    <div key={field.name} className="flex flex-col gap-2">
                        <Label htmlFor={`field-${field.name}`}>
                            {field.label}
                            {field.optional && <span className="font-normal text-muted-foreground">(optional)</span>}
                        </Label>
                        <FieldInput field={field} value={values[field.name]} relations={relations} />
                        {field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}
                    </div>
                ),
            )}

            {state?.error && (
                <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {state.error}
                </p>
            )}

            <div className="flex gap-2">
                <Button type="submit" disabled={pending}>
                    {pending ? "Saving…" : "Save"}
                </Button>
                <Link href={cancelHref} className={buttonVariants({ variant: "outline" })}>
                    Cancel
                </Link>
            </div>
        </form>
    );
}
