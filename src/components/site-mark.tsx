import { cn } from "@/lib/utils"
import { USER } from "@/features/portfolio/data/user"

const INITIALS = `${USER.firstName[0]}${USER.lastName[0]}`

export function SiteMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid h-6 min-w-6 place-items-center bg-foreground px-1 font-mono text-[11px] leading-none font-semibold tracking-tight text-background select-none",
        className
      )}
    >
      {INITIALS}
    </span>
  )
}
