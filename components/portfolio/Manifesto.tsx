import { Fragment } from "react"

import { cn } from "@/lib/utils"

/**
 * Manifeste : les mots s'allument un à un au fil du scroll.
 * CSS pur (scroll-driven animations) : aucun JS ; navigateurs sans support
 * ou « réduire les animations » → texte affiché directement en pleine couleur.
 */
export function Manifesto({ text, className }: { text: string; className?: string }) {
  // Un tiret isolé reste collé au mot précédent : jamais en début de ligne
  // (il ressemblerait à une puce de liste).
  const words = text.split(" ").reduce<string[]>((acc, word) => {
    if (word === "-" && acc.length) acc[acc.length - 1] += "\u00a0-"
    else acc.push(word)
    return acc
  }, [])
  return (
    <p className={cn("manifesto", className)}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            className="manifesto-w"
            style={{ "--p": (i / (words.length - 1)).toFixed(3) } as React.CSSProperties}
          >
            {word}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </p>
  )
}
