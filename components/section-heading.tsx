import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  children,
  className,
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div id={id} className={cn("scroll-mt-24", className)}>
      <h2 className="text-base font-semibold text-foreground tracking-tight pb-2 border-b border-border/60">
        {children}
      </h2>
    </div>
  )
}
