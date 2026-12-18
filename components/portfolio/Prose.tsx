import type { Block, ListItem } from "@/content/projects"
import { QualityControlDiagram } from "@/components/portfolio/QualityControlDiagram"
import { cn } from "@/lib/utils"

/** Styles typographiques partagés (case studies, About). */
export const h1Class =
  "font-serif text-[36px] leading-[1.1] font-normal tracking-[-0.02em] md:text-[52px]"
export const h2Class =
  "font-serif text-[30px] leading-[1.15] font-normal tracking-[-0.015em] md:text-[38px]"

export function H2({
  id,
  className,
  children,
}: {
  id?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <h2 id={id} className={cn(h2Class, className)}>
      {children}
    </h2>
  )
}

function Item({ item }: { item: ListItem }) {
  if (typeof item === "string") return <span>{item}</span>
  return (
    <span>
      <span className="block font-medium">{item.title}</span>
      <span className="mt-1 block">{item.text}</span>
    </span>
  )
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        if (block.type === "p") return <p key={i}>{block.text}</p>

        if (block.type === "figure") return <QualityControlDiagram key={i} />

        if (block.type === "ol")
          return (
            <ol key={i} className="space-y-3">
              {block.items.map((item, j) => (
                <li key={j} className="grid grid-cols-[2rem_1fr]">
                  <span
                    aria-hidden="true"
                    className="pt-[0.2em] font-mono text-[13px] text-muted-foreground"
                  >
                    {j + 1}.
                  </span>
                  <Item item={item} />
                </li>
              ))}
            </ol>
          )

        return (
          <ul key={i} className="space-y-3">
            {block.items.map((item, j) => (
              <li key={j} className="grid grid-cols-[2rem_1fr]">
                <span aria-hidden="true" className="text-muted-foreground">
                  —
                </span>
                <Item item={item} />
              </li>
            ))}
          </ul>
        )
      })}
    </div>
  )
}
