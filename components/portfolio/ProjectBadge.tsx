import { cn } from "@/lib/utils"

/** Badge de projet (tag mono en accent). */
export function ProjectBadge({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-accent/25 px-2.5 py-0.5 font-mono text-[13px] leading-5 tracking-[0.02em] text-accent-text",
        className
      )}
    >
      {children}
    </span>
  )
}
