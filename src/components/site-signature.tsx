import { cn } from "@/lib/utils"
import { USER } from "@/features/portfolio/data/user"

/** Static handwritten signature. Swap for an SVG of your real one if you like. */
export function SiteSignature({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block -rotate-3 font-handwritten text-4xl/none text-blue-900 select-none dark:text-foreground",
        className
      )}
    >
      {USER.displayName}
    </span>
  )
}
