"use client"

import { useEffect, useRef } from "react"

/**
 * Fade + translate subtil à l'entrée dans le viewport (500ms, easeOut).
 * L'état initial est rendu côté serveur (attribut `data-reveal`) : aucun
 * flash au chargement. La transition est en CSS (globals.css) ; ce composant
 * ne fait que basculer l'attribut quand le bloc entre dans le viewport.
 */
export function Reveal({
  children,
  className,
  disabled,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  /** Contenu au-dessus de la ligne de flottaison : rendu immédiat (préserve le LCP). */
  disabled?: boolean
  /** Décalage en secondes (apparition en cascade). */
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.reveal = "in"
        io.disconnect()
      },
      { rootMargin: "0px 0px -10% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (disabled) return <div className={className}>{children}</div>

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  )
}
