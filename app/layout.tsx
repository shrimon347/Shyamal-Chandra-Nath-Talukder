import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

import { Providers } from "@/components/providers/Providers";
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

export const metadata: Metadata = {
    title: "Shyamal Chandra Nath Talukder — Economist",
    description:
        "Economic and econometric modeling, data analysis and macroeconomic research — applied to trade, investment and public-policy reform in Bangladesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        // The theme script sets `class="dark"` before hydration, hence suppressHydrationWarning.
        <html lang="en" className={`${bricolage.variable} ${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </head>
            <body className="min-h-screen">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
