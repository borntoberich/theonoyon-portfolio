"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * Visuel génératif en WebGL (sans dépendance) : kaléidoscope de bruit fractal
 * qui s'écoule depuis le centre, dans la palette encre / kraft / ivoire.
 * - S'arrête hors écran et onglet masqué.
 * - prefers-reduced-motion : une seule image fixe.
 * - Sans WebGL : le dégradé CSS du conteneur reste visible.
 */

const vertex = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

const fragment = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform float calm;

float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * n(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * r) / r.y;
  float d = length(uv);
  float a = atan(uv.y, uv.x);

  // Symétrie d'ordre 6 (kaléidoscope)
  float k = 6.0;
  float seg = 6.2831853 / k;
  a = mod(a, seg);
  a = abs(a - seg * 0.5);

  // Coordonnées « tunnel » : le motif s'écoule vers l'extérieur
  float z = log(d + 0.02) * 1.4 - t * 0.06;
  vec2 p = vec2(z, a * 2.2);

  vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t * 0.02)), fbm(p * 1.6 + vec2(5.2, 1.3)));
  float f = fbm(p * 2.0 + 2.6 * q);

  // Écailles : petites cellules qui donnent la texture
  vec2 sc = vec2(z * 14.0, a * 34.0);
  vec2 cell = fract(sc) - 0.5;
  float scale = smoothstep(0.5, 0.12, length(cell * vec2(1.0, 1.25)) + 0.25 * n(floor(sc)));

  vec3 ink = vec3(0.075, 0.072, 0.068);
  vec3 umber = vec3(0.30, 0.20, 0.13);
  vec3 kraftDark = vec3(0.56, 0.37, 0.23);
  vec3 kraft = vec3(0.83, 0.635, 0.50);
  vec3 ivory = vec3(0.98, 0.965, 0.93);

  vec3 col = mix(ink, umber, smoothstep(0.25, 0.5, f));
  col = mix(col, kraftDark, smoothstep(0.45, 0.65, f));
  col = mix(col, kraft, smoothstep(0.6, 0.78, f + 0.12 * q.x));
  col = mix(col, ivory, smoothstep(0.78, 0.95, f + 0.1 * q.y) * 0.55);
  col *= 0.78 + 0.32 * scale;

  // Centre plus sombre : lisibilité du texte
  float v = smoothstep(0.08, 0.85, d);
  col *= mix(0.32 + 0.1 * calm, 1.0, v);
  // Vignettage léger sur les bords
  col *= 1.0 - 0.25 * smoothstep(0.9, 1.6, d);

  gl_FragColor = vec4(col, 1.0);
}
`

export function ShaderCanvas({
  className,
  calm = false,
  showControl = true,
}: {
  className?: string
  /** Version plus discrète (panneau Contact). */
  calm?: boolean
  showControl?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  const [supported, setSupported] = useState(true)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false })
    if (!gl) {
      setSupported(false)
      return
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertex))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragment))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setSupported(false)
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "p")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uR = gl.getUniformLocation(prog, "r")
    const uT = gl.getUniformLocation(prog, "t")
    gl.uniform1f(gl.getUniformLocation(prog, "calm"), calm ? 1 : 0)

    // Rendu logiciel (pas de GPU) : le shader coûterait trop cher au CPU → image fixe.
    const dbg = gl.getExtension("WEBGL_debug_renderer_info")
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ""
    const software = /swiftshader|llvmpipe|software/i.test(renderer)
    const reduced =
      software || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Rendu sous-échantillonné : le motif est doux, inutile de payer la pleine résolution.
    const scale =
      Math.min(window.devicePixelRatio || 1, 1.5) * (window.innerWidth < 768 ? 0.45 : 0.6)

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale))
      const h = Math.max(1, Math.round(canvas.clientHeight * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      gl.uniform2f(uR, w, h)
    }

    let visible = true
    let raf = 0
    let time = 12
    let last = performance.now()

    const draw = () => {
      resize()
      gl.uniform1f(uT, time)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    // 30 images/s suffisent pour un mouvement aussi lent.
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / 30) return
      const dt = Math.min(now - last, 100) / 1000
      last = now
      if (!pausedRef.current) time += dt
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

    // Démarrage différé : le texte du hero s'affiche d'abord, le visuel ensuite.
    let ready = false
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!ready) return
      if (visible && !document.hidden) start()
      else stop()
    })
    io.observe(canvas)

    const boot = () => {
      ready = true
      draw()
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
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [calm])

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
