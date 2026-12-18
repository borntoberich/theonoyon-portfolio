"use client"

import { Fragment, useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

/**
 * Titre révélé mot par mot : chaque mot remonte derrière un masque.
 * Le texte est rendu visible côté serveur ; l'état masqué n'est posé
 * qu'en JS, et seulement si le titre est encore hors écran (pas de flash,
 * rien de caché sans JS ni avec « réduire les animations »).
 */
export function SplitReveal({
  children,
  className,
  delay = 0,
}: {
  /** Texte brut (découpé automatiquement) ou mots déjà balisés `.split-w > .split-i`. */
  children: React.ReactNode
  className?: string
  /** Décalage en millisecondes avant le premier mot. */
  delay?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) return

    el.dataset.split = "armed"
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.split = "in"
        io.disconnect()
      },
      { rootMargin: "0px 0px -12% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const content =
    typeof children === "string"
      ? children.split(" ").map((word, i, words) => (
          <Fragment key={i}>
            <span className="split-w">
              <span className="split-i" style={{ "--i": i } as React.CSSProperties}>
                {word}
              </span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))
      : children

  return (
    <span
      ref={ref}
      className={cn("split", className)}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {content}
    </span>
  )
}
