"use client";

/**
 * Link to a home-page section (e.g. "#about").
 * On the home page it is a plain anchor, so Lenis smooth-scrolls to it;
 * on other pages it becomes a client-side navigation to "/#about".
 */
import Link from "next/link";
import { usePathname } from "next/navigation";

type SectionLinkProps = Omit<React.ComponentPropsWithoutRef<"a">, "href"> & {
    /** Section hash, including the leading "#". */
    hash: `#${string}`;
};

export function SectionLink({ hash, ...rest }: SectionLinkProps) {
    const isHome = usePathname() === "/";
    return isHome ? <a href={hash} {...rest} /> : <Link href={`/${hash}`} {...rest} />;
}
