import { Providers } from "@/components/providers/Providers";

/** Public pages: smooth scroll, motion, preloader and scroll progress. The admin has its own layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return <Providers>{children}</Providers>;
}
