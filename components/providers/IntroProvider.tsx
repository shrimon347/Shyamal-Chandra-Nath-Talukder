"use client";

/**
 * Tracks whether the preloader has finished, so intro animations
 * (hero reveal, counters) wait until the page is actually visible.
 */
import { createContext, useCallback, useContext, useMemo, useState } from "react";

type IntroState = { ready: boolean; markReady: () => void };

const IntroContext = createContext<IntroState>({ ready: true, markReady: () => {} });

export function IntroProvider({ children }: { children: React.ReactNode }) {
    const [ready, setReady] = useState(false);
    const markReady = useCallback(() => setReady(true), []);
    const value = useMemo(() => ({ ready, markReady }), [ready, markReady]);

    return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
