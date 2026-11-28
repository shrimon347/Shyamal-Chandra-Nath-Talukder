"use client";

import { cn } from "cn";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import { saveRecord } from "@/app/admin/actions";
import { BlocksEditor, PairsEditor } from "@/components/admin/JsonEditors";
import { Button } from "@/components/admin/ui/button";
import { Spinner } from "@/components/admin/ui/spinner";
import { Checkbox } from "@/components/admin/ui/checkbox";
import { pad } from "@/components/admin/page-header";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/admin/ui/field";
import { Input } from "@/components/admin/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/admin/ui/native-select";
import { Textarea } from "@/components/admin/ui/textarea";
import type { Block } from "@/lib/admin/parse";
import type { Field as FieldConfig, TableKey } from "@/lib/admin/tables";

/** Field types that take the full width of the form grid. */
const WIDE = new Set<FieldConfig["type"]>(["textarea", "blocks", "pairs"]);

export type Relations = Record<string, { value: number; label: string }[]>;

type Props = {
    tableKey: TableKey;
    /** null creates a new row */
    id: string | null;
    fields: FieldConfig[];
    values: Record<string, unknown>;
    relations: Relations;
    onSuccess: () => void;
    /** Extra buttons beside Save, e.g. the dialog's Cancel. */
    actions?: React.ReactNode;
    /** Scroll the fields and keep the buttons visible (inside dialogs). */
    scroll?: boolean;
};

function FieldInput({ field, value, relations }: { field: FieldConfig; value: unknown; relations: Relations }) {
    const id = `field-${field.name}`;
    const text = value == null ? "" : String(value);

    switch (field.type) {
        case "textarea":
            return <Textarea id={id} name={field.name} defaultValue={text} rows={field.name === "aboutBody" ? 10 : 4} required={!field.optional} />;
        case "number":
            return <Input id={id} name={field.name} type="number" step={1} defaultValue={text} required />;
        case "email":
        case "url":
            return <Input id={id} name={field.name} type={field.type} defaultValue={text} required={!field.optional} />;
        case "password":
            return <Input id={id} name={field.name} type="password" autoComplete="new-password" />;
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

export function RecordForm({ tableKey, id, fields, values, relations, onSuccess, actions, scroll }: Props) {
    const [state, formAction, pending] = useActionState(
        (previous: Awaited<ReturnType<typeof saveRecord>>, form: FormData) => saveRecord(tableKey, id, previous, form),
        undefined,
    );

    useEffect(() => {
        if (state?.ok) onSuccess();
        else if (state?.error) toast.error(state.error);
        // only react to a new result from the server
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state]);

    const renderField = (field: FieldConfig) =>
        field.type === "checkbox" ? (
            <Field key={field.name} orientation="horizontal" className="self-end py-2">
                <Checkbox id={`field-${field.name}`} name={field.name} defaultChecked={Boolean(values[field.name])} />
                <FieldLabel htmlFor={`field-${field.name}`}>{field.label}</FieldLabel>
            </Field>
        ) : (
            <Field key={field.name} className={WIDE.has(field.type) ? "md:col-span-2" : undefined}>
                <FieldLabel htmlFor={`field-${field.name}`}>
                    {field.label}
                    {field.optional && <span className="font-normal text-muted-foreground normal-case">(optional)</span>}
                </FieldLabel>
                <FieldInput field={field} value={values[field.name]} relations={relations} />
                {field.hint && <FieldDescription>{field.hint}</FieldDescription>}
            </Field>
        );

    const groups = fields.reduce<{ name: string; fields: FieldConfig[] }[]>((list, field) => {
        const name = field.group ?? "";
        const group = list.find((g) => g.name === name);
        if (group) group.fields.push(field);
        else list.push({ name, fields: [field] });
        return list;
    }, []);
    const grouped = groups.some((group) => group.name);

    const saveButton = (
        <Button type="submit" size="lg" disabled={pending}>
            {pending ? (
                <>
                    <Spinner /> Saving…
                </>
            ) : (
                "Save changes"
            )}
        </Button>
    );

    if (grouped) {
        // Long forms: one row per group, label column on the left like the landing page's section index.
        return (
            <form action={formAction} className="flex flex-col">
                <div className="flex flex-col gap-px border bg-border">
                    {groups.map((group, index) => (
                        <fieldset key={group.name} className="grid gap-px md:grid-cols-[minmax(220px,1fr)_3fr]">
                            <legend className="sr-only">{group.name}</legend>
                            <div aria-hidden="true" className="flex items-start gap-3 bg-background px-5 py-5 font-mono text-[13px] tracking-label">
                                <span className="flex h-7 min-w-9 items-center justify-center bg-ink px-2 text-xs font-medium text-accent">{pad(index + 1)}</span>
                                <span className="pt-1 font-semibold uppercase">{group.name}</span>
                            </div>
                            <div className="grid gap-x-6 gap-y-5 bg-background px-5 py-6 md:grid-cols-2 md:px-8">{group.fields.map(renderField)}</div>
                        </fieldset>
                    ))}
                </div>
                <div className="sticky bottom-0 z-10 flex items-center justify-end gap-3 border border-t-0 bg-background/95 px-5 py-3 backdrop-blur">
                    {state?.error && <FieldError className="mr-auto">{state.error}</FieldError>}
                    {actions}
                    {saveButton}
                </div>
            </form>
        );
    }

    return (
        <form action={formAction} className={scroll ? "flex min-h-0 flex-1 flex-col gap-4" : "flex flex-col gap-6"}>
            <div className={cn("grid gap-x-6 gap-y-5 md:grid-cols-2", scroll && "-mx-4 min-h-0 flex-1 overflow-y-auto px-4 py-1")}>
                {fields.map(renderField)}
            </div>

            {state?.error && <FieldError>{state.error}</FieldError>}

            <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
                {actions}
                {saveButton}
            </div>
        </form>
    );
}
