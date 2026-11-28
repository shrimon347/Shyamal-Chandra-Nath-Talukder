"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import { saveRecord } from "@/app/admin/actions";
import { BlocksEditor, PairsEditor } from "@/components/admin/JsonEditors";
import { Button } from "@/components/admin/ui/button";
import { Checkbox } from "@/components/admin/ui/checkbox";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/admin/ui/field";
import { Input } from "@/components/admin/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/admin/ui/native-select";
import { Textarea } from "@/components/admin/ui/textarea";
import type { Block } from "@/lib/admin/parse";
import type { Field as FieldConfig, TableKey } from "@/lib/admin/tables";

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

    return (
        <form action={formAction} className={scroll ? "flex min-h-0 flex-1 flex-col gap-4" : "flex flex-col gap-6"}>
            <FieldGroup className={scroll ? "-mx-4 min-h-0 flex-1 overflow-y-auto px-4 py-1" : undefined}>
                {fields.map((field) =>
                    field.type === "checkbox" ? (
                        <Field key={field.name} orientation="horizontal">
                            <Checkbox id={`field-${field.name}`} name={field.name} defaultChecked={Boolean(values[field.name])} />
                            <FieldLabel htmlFor={`field-${field.name}`}>{field.label}</FieldLabel>
                        </Field>
                    ) : (
                        <Field key={field.name}>
                            <FieldLabel htmlFor={`field-${field.name}`}>
                                {field.label}
                                {field.optional && <span className="font-normal text-muted-foreground">(optional)</span>}
                            </FieldLabel>
                            <FieldInput field={field} value={values[field.name]} relations={relations} />
                            {field.hint && <FieldDescription>{field.hint}</FieldDescription>}
                        </Field>
                    ),
                )}
            </FieldGroup>

            {state?.error && <FieldError>{state.error}</FieldError>}

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                {actions}
                <Button type="submit" disabled={pending}>
                    {pending ? "Saving…" : "Save"}
                </Button>
            </div>
        </form>
    );
}
