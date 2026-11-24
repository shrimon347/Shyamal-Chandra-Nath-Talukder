"use client";

/**
 * Theme store backed by localStorage + the OS colour-scheme media query.
 * No provider needed: every `useTheme()` subscribes to the same store.
 */
import { useCallback, useSyncExternalStore } from "react";

import { THEME_STORAGE_KEY, type ThemePreference } from "@/lib/theme";

export type ResolvedTheme = "light" | "dark";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

function readPreference(): ThemePreference {
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        return stored === "light" || stored === "dark" ? stored : "system";
    } catch {
        return "system";
    }
}

/** Apply the resolved theme to <html> immediately (synchronous DOM update). */
function applyTheme(preference: ThemePreference) {
    const dark =
        preference === "dark" || (preference === "system" && window.matchMedia(DARK_QUERY).matches);
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
}

function subscribe(onChange: () => void) {
    listeners.add(onChange);
    const media = window.matchMedia(DARK_QUERY);

    const onSystemChange = () => {
        if (readPreference() === "system") applyTheme("system");
        onChange();
    };
    // keep tabs in sync
    const onStorage = (e: StorageEvent) => {
        if (e.key !== THEME_STORAGE_KEY) return;
        applyTheme(readPreference());
        onChange();
    };

    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
        listeners.delete(onChange);
        media.removeEventListener("change", onSystemChange);
        window.removeEventListener("storage", onStorage);
    };
}

const readResolved = (): ResolvedTheme =>
    document.documentElement.classList.contains("dark") ? "dark" : "light";

export function useTheme() {
    // Server + hydration render as "system"/"light"; the real values apply right after.
    const theme = useSyncExternalStore(subscribe, readPreference, () => "system" as const);
    /** The theme actually shown (system preference resolved). */
    const resolvedTheme = useSyncExternalStore(subscribe, readResolved, () => "light" as const);

    const setTheme = useCallback((next: ThemePreference) => {
        try {
            if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
            else localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            // storage unavailable (private mode): still apply for this page view
        }
        applyTheme(next);
        listeners.forEach((listener) => listener());
    }, []);

    return { theme, resolvedTheme, setTheme };
}
