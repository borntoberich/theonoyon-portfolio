import { cn } from "@/lib/utils"

export function Container({
  className,
  size = "default",
  children,
}: {
  className?: string
  /** « wide » : grille large de la homepage, de la nav et du footer. */
  size?: "default" | "wide"
  children: React.ReactNode
}) {
  return (
    <div className="w-full px-6 md:px-12 lg:px-16">
      <div
        className={cn(
          "mx-auto w-full",
          size === "wide" ? "max-w-[1200px]" : "max-w-[720px]",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}
