/**
 * Shared class recipes. Kept outside "use client" modules so Server Components can import them.
 */

/** Muted text inside an interactive `Cell` — lightens when the cell inverts on hover. */
export const hoverMuted = "transition-colors duration-250 group-hover/cell:text-fog-muted";

/** Icon tile inside an interactive `Cell` — turns accent when the cell inverts on hover. */
export const hoverIconTile = "group-hover/cell:bg-accent group-hover/cell:text-ink";

/** Icon tile pop: grows and rotates slightly when its cell is hovered. */
export const iconPop =
    "transition-[background-color,color,transform] duration-300 group-hover/cell:scale-110 group-hover/cell:-rotate-6";
