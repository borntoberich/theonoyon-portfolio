"use client"

import { useEffect, useRef, useState } from "react"

import { createShaderProgram, type ShaderParams } from "@/lib/shader"
import { cn } from "@/lib/utils"

/**
 * Visuel génératif animé (hero, panneau Contact).
 * - Réagit à la souris (tourbillon, parallaxe) et au défilement (le motif s'écoule et s'assombrit).
 * - Démarre après le chargement, s'arrête hors écran et onglet masqué, 30 images/s.
 * - prefers-reduced-motion ou rendu sans GPU : une seule image fixe.
 * - Sans WebGL : le dégradé CSS du conteneur reste visible.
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
    // Rendu sous-échantillonné : le motif est doux, inutile de payer la pleine résolution.
    const scale =
      Math.min(window.devicePixelRatio || 1, 1.5) *
      (window.innerWidth < 768 ? 0.45 : 0.6) *
      (program.software ? 0.5 : 1)

    let time = 12
    let last = performance.now()
    let raf = 0
    let visible = true
    let ready = false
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

    // 30 images/s suffisent pour un mouvement aussi lent.
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / 30) return
      const dt = Math.min(now - last, 100) / 1000
      last = now
      if (!pausedRef.current) {
        time += dt
        mouse[0] += (target[0] - mouse[0]) * 0.06
        mouse[1] += (target[1] - mouse[1]) * 0.06
      }
      draw()
    }

    const start = () => {
      cancelAnimationFrame(raf)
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
    const ro = new ResizeObserver(() => ready && draw())
    ro.observe(canvas)

    return () => {
      stop()
      window.clearTimeout(bootTimer)
      window.removeEventListener("load", scheduleBoot)
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("visibilitychange", onVisibility)
      io.disconnect()
      ro.disconnect()
    }
  }, [paramsKey, interactive])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 h-full w-full transition-opacity duration-1000",
          (!supported || !shown) && "opacity-0!",
          className
        )}
      />
      {showControl && supported && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Relancer l'animation" : "Mettre l'animation en pause"}
          className="absolute right-4 bottom-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-[#141413]/70 text-[#faf9f5] backdrop-blur-sm transition-colors hover:bg-[#141413] motion-reduce:hidden md:right-6 md:bottom-6"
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
