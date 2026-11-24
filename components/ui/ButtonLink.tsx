import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

const variants = {
    accent: "border-accent bg-accent font-bold text-ink hover:border-accent-hover hover:bg-accent-hover",
    outline: "border-paper/40 bg-ink font-semibold text-paper hover:border-paper/80",
} as const;

const sizes = {
    md: "min-h-14.5 px-6.5",
    lg: "min-h-15.5 px-7",
} as const;

type ButtonLinkProps = React.ComponentPropsWithoutRef<"a"> & {
    variant?: keyof typeof variants;
    size?: keyof typeof sizes;
    /** Trailing Lucide icon; nudges on hover. */
    icon?: LucideIcon;
};

export function ButtonLink({ variant = "accent", size = "md", icon: Icon, className, children, ...rest }: ButtonLinkProps) {
    return (
        <a
            {...rest}
            className={cn(
                "group/btn inline-flex items-center gap-2.5 border transition-colors duration-200",
                variants[variant],
                sizes[size],
                className,
            )}
        >
            {children}
            {Icon && (
                <Icon
                    aria-hidden="true"
                    className="size-4.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    strokeWidth={2.25}
                />
            )}
        </a>
    );
}
