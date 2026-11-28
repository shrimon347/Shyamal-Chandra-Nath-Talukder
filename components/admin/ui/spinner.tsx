import { cn } from "cn"

/**
 * Ring spinner: a faint full track with a solid arc, both in `currentColor`,
 * so it reads on any background (ink text on lime buttons, ink or lime on pages).
 */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      className={cn("size-4 shrink-0 animate-spin", className)}
      {...props}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.18" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  )
}

export { Spinner }
