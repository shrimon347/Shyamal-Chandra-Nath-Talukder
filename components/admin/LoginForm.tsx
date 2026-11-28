"use client";

import { useActionState } from "react";

import { login } from "@/app/admin/actions";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";

export function LoginForm() {
    const [state, action, pending] = useActionState(login, undefined);

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle>Admin login</CardTitle>
                <CardDescription>Sign in to edit the site.</CardDescription>
            </CardHeader>
            <CardContent>
                <form action={action} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" autoComplete="username" required />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" autoComplete="current-password" required />
                    </div>
                    {state?.error && (
                        <p role="alert" className="text-sm text-destructive">
                            {state.error}
                        </p>
                    )}
                    <Button type="submit" disabled={pending}>
                        {pending ? "Signing in…" : "Sign in"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
