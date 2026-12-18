"use client"

import { useEffect, useRef, useState } from "react"

const NUMBER = /\d+(?:,\d+)?/

/**
 * Chiffre qui défile de 0 à sa valeur à l'entrée dans le viewport.
 * La valeur finale est rendue côté serveur et lue telle quelle par les
 * lecteurs d'écran ; le défilement n'est qu'un calque visuel.
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    const match = value.match(NUMBER)
    if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const decimals = match[0].split(",")[1]?.length ?? 0
    const target = Number(match[0].replace(",", "."))
    // En dessous de 10 sans décimale, le défilement n'apporte rien.
    if (target < 10 && decimals === 0) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) return

    const format = (n: number) =>
      value.replace(NUMBER, n.toFixed(decimals).replace(".", ","))
    setDisplay(format(0))

    let frame = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 4)
          setDisplay(p < 1 ? format(target * eased) : value)
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { rootMargin: "0px 0px -15% 0px" }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {display}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
