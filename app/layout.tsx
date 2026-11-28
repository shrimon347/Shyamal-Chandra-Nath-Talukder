import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

import { getContent } from "@/lib/content";
import { themeInitScript } from "@/lib/theme";

const bricolage = Bricolage_Grotesque({
    variable: "--font-bricolage",
    subsets: ["latin"],
    axes: ["opsz"],
    display: "swap",
});

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin"],
    display: "swap",
});

const plexMono = IBM_Plex_Mono({
    variable: "--font-plex-mono",
    subsets: ["latin"],
    weight: ["400", "500"],
    display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
    const { site } = await getContent();
    return { title: site.seoTitle, description: site.seoDescription };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        // The theme script sets `class="dark"` before hydration, hence suppressHydrationWarning.
        <html lang="en" className={`${bricolage.variable} ${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </head>
            <body className="min-h-screen">
                {children}
            </body>
        </html>
    );
}
