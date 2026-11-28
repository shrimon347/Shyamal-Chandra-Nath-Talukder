import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/LoginForm";
import { getUser } from "@/lib/auth";

export default async function LoginPage() {
    if (await getUser()) redirect("/admin");

    return (
        <main className="flex min-h-dvh items-center justify-center p-6">
            <LoginForm />
        </main>
    );
}
