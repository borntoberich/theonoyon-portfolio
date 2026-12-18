"use client"

import { useEffect, useRef, useState } from "react"

import { createShaderProgram, type ShaderParams } from "@/lib/shader"
import { cn } from "@/lib/utils"

/**
 * Visuel génératif animé (hero, panneau Contact).
 * - Réagit à la souris (parallaxe douce) et au défilement (le motif s'écoule et s'assombrit).
 * - Démarre après le chargement, s'arrête hors écran et onglet masqué.
 * - ~60 images/s à cadence régulière ; la résolution baisse d'elle-même si le GPU peine.
 * - prefers-reduced-motion ou rendu sans GPU : une seule image fixe.
 * - Sans WebGL : le dégradé CSS du conteneur reste visible.
 * - Contexte GPU perdu (mise en veille, onglet longtemps en arrière-plan sur
 *   mobile) : retour en fondu au dégradé, puis relance si le navigateur le rend.
 */
export function ShaderCanvas({
  className,
  params,
  interactive = false,
  showControl = true,
}: {
  className?: string
  params?: ShaderParams
  /** Souris + défilement (hero). */
  interactive?: boolean
  showControl?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  const [supported, setSupported] = useState(true)
  const [shown, setShown] = useState(false)
  const [lost, setLost] = useState(false)
  // Incrémenté quand le navigateur rend le contexte GPU : recrée le programme.
  const [generation, setGeneration] = useState(0)
  const paramsKey = JSON.stringify(params ?? {})

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const program = createShaderProgram(canvas)
    if (!program) {
      setSupported(false)
      return
    }
    program.set(JSON.parse(paramsKey) as ShaderParams)

    const reduced =
      program.software || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const finePointer = window.matchMedia("(pointer: fine)").matches
    // Résolution du canvas en pixels par pixel CSS. Assez fine pour que les
    // points du motif ne crépitent pas ; abaissée automatiquement si besoin.
    const dpr = window.devicePixelRatio || 1
    const mobile = window.innerWidth < 768
    let scale = program.software ? 0.5 : mobile ? Math.min(dpr, 2) * 0.5 : Math.min(dpr, 1.25)
    const minScale = mobile ? 0.5 : 0.6

    let time = 12
    let last = performance.now()
    let raf = 0
    let frameAvg = 0
    let frameCount = 0
    let lastScroll = -1
    let visible = true
    let ready = false
    let contextLost = false
    const mouse: [number, number] = [0, 0]
    const target: [number, number] = [0, 0]

    const scrollProgress = () => {
      if (!interactive) return 0
      const rect = canvas.getBoundingClientRect()
      return Math.min(Math.max(-rect.top / rect.height, 0), 1)
    }

    const draw = () =>
      program.draw({
        w: Math.max(1, Math.round(canvas.clientWidth * scale)),
        h: Math.max(1, Math.round(canvas.clientHeight * scale)),
        t: time,
        m: mouse,
        s: scrollProgress(),
      })

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const elapsed = now - last
      // ~60 images/s : sur un écran 120 Hz on saute une image sur deux, de façon
      // régulière (seuil sous 16,7 ms pour absorber la gigue de l'horloge).
      if (elapsed < 1000 / 75) return
      last = now
      const dt = Math.min(elapsed, 100) / 1000

      if (pausedRef.current) {
        // En pause : on ne redessine que si le défilement a changé.
        const sNow = scrollProgress()
        if (sNow === lastScroll) return
        lastScroll = sNow
        draw()
        return
      }

      time += dt
      // Lissage indépendant de la cadence : la souris est rejointe en ~0,5 s.
      const ease = 1 - Math.exp(-dt / 0.5)
      mouse[0] += (target[0] - mouse[0]) * ease
      mouse[1] += (target[1] - mouse[1]) * ease

      // Qualité adaptative : si les images arrivent trop lentement, on baisse la résolution.
      if (elapsed < 100) {
        frameAvg = frameCount ? frameAvg * 0.95 + elapsed * 0.05 : elapsed
        frameCount++
        if (frameCount > 60 && frameAvg > 24 && scale > minScale) {
          scale = Math.max(minScale, scale * 0.8)
          frameCount = 0
        }
      }
      draw()
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (contextLost) return
      if (reduced) {
        draw()
        return
      }
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => cancelAnimationFrame(raf)

    const onPointer = (e: PointerEvent) => {
      target[0] = (e.clientX / window.innerWidth) * 2 - 1
      target[1] = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    if (interactive && finePointer && !reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true })
    }

    // Démarrage différé : le texte s'affiche d'abord, le visuel ensuite.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!ready) return
      if (visible && !document.hidden) start()
      else stop()
    })
    io.observe(canvas)

    // Un canvas hors écran (panneau Contact) ne calcule rien avant d'être visible.
    const boot = () => {
      ready = true
      setShown(true)
      if (visible && !document.hidden) start()
    }
    let bootTimer = 0
    const scheduleBoot = () => {
      bootTimer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) window.requestIdleCallback(boot, { timeout: 1500 })
        else boot()
      }, 600)
    }
    if (document.readyState === "complete") scheduleBoot()
    else window.addEventListener("load", scheduleBoot, { once: true })

    const onVisibility = () => {
      if (!ready) return
      if (document.hidden || !visible) stop()
      else start()
    }
    document.addEventListener("visibilitychange", onVisibility)
    const ro = new ResizeObserver(() => ready && !contextLost && draw())
    ro.observe(canvas)

    const onContextLost = (e: Event) => {
      e.preventDefault() // autorise la restauration du contexte
      contextLost = true
      stop()
      setLost(true)
    }
    const onContextRestored = () => {
      setLost(false)
      setGeneration((g) => g + 1)
    }
    canvas.addEventListener("webglcontextlost", onContextLost)
    canvas.addEventListener("webglcontextrestored", onContextRestored)

    return () => {
      stop()
      window.clearTimeout(bootTimer)
      window.removeEventListener("load", scheduleBoot)
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("visibilitychange", onVisibility)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener("webglcontextlost", onContextLost)
      canvas.removeEventListener("webglcontextrestored", onContextRestored)
    }
  }, [paramsKey, interactive, generation])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 h-full w-full transition-opacity duration-1000",
          (!supported || !shown || lost) && "opacity-0!",
          className
        )}
      />
      {showControl && supported && !lost && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Relancer l'animation" : "Mettre l'animation en pause"}
          className="absolute right-4 bottom-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-ink/70 text-ivory backdrop-blur-sm transition-colors hover:bg-ink motion-reduce:hidden md:right-6 md:bottom-6"
        >
          {paused ? (
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
              <rect x="3.5" y="2.5" width="3" height="11" rx="0.5" fill="currentColor" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="0.5" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </>
  )
}
