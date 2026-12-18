import Link from "next/link"

import { Container } from "@/components/portfolio/Container"
import { ShaderCanvas } from "@/components/portfolio/ShaderCanvas"
import { site } from "@/lib/site"

/**
 * Hero pleine page : visuel génératif bord à bord, texte centré en capitales serif.
 * Identique en light et dark. Remonte sous la nav (-mt-16), qui devient
 * transparente par-dessus (data-hero, voir Nav). Pastille et bandeau alignés
 * sur la grille de la nav.
 */
export function Hero() {
  return (
    <section data-hero aria-labelledby="hero-title" className="-mt-16">
      <div
        className="relative isolate flex h-svh min-h-[620px] flex-col overflow-hidden text-[#faf9f5] [&_:focus-visible]:outline-[#d4a27f]"
        style={{
          background: "radial-gradient(circle at 50% 50%, #141413 20%, #4d3321 60%, #8f5f3a 100%)",
        }}
      >
        <Container size="wide" className="pt-20 md:pt-24">
          <p className="enter inline-flex items-center gap-2 rounded-full bg-[#141413]/60 px-3 py-1 font-mono text-[12px] tracking-[0.02em] backdrop-blur-sm">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#d4a27f] opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-[#d4a27f]" />
            </span>
            Disponible · septembre 2027
          </p>
        </Container>

        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="enter font-serif text-[13px] tracking-[0.28em] uppercase md:text-[17px]">
            Junior GTM &amp; Marketing Operations
          </p>
          <h1
            id="hero-title"
            aria-label="Théo Noyon"
            className="enter-rise mt-6 font-serif text-[56px] leading-[0.95] font-normal tracking-[-0.01em] uppercase md:text-[112px] lg:text-[136px]"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            Th<span className="text-[#d4a27f]">é</span>o
            <br />
            Noyon
          </h1>
          <span
            aria-hidden="true"
            className="enter mt-8 h-px w-24 bg-[#faf9f5]/70"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          />
          <p
            className="enter-rise mt-8 max-w-[520px] text-[#faf9f5]/85 md:text-lg"
            style={{ "--delay": "200ms" } as React.CSSProperties}
          >
            Je conçois et déploie des workflows IA appliqués au marketing dans un environnement
            multi-marchés.
          </p>
          <div
            className="enter mt-9 flex flex-wrap justify-center gap-3"
            style={{ "--delay": "260ms" } as React.CSSProperties}
          >
            <Link
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#faf9f5] px-6 text-sm font-medium text-[#141413] transition-colors duration-200 hover:bg-[#f0eee6]"
            >
              View projects <span aria-hidden="true">→</span>
            </Link>
            <a
              href={site.cv.href}
              download={site.cv.filename}
              className="inline-flex h-11 items-center rounded-full border border-[#faf9f5]/40 px-6 text-sm font-medium transition-colors duration-200 hover:border-[#faf9f5] hover:bg-[#faf9f5]/10"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Mobile : éléments empilés, sans séparateurs qui pendraient en fin de ligne. */}
        <Container size="wide" className="pr-14 pb-6 md:pr-0 md:pb-8">
          <ul className="flex flex-col items-start gap-y-1 font-mono text-[12px] tracking-[0.02em] text-[#faf9f5]/75 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
            <li>Manutan Group</li>
            <li aria-hidden="true" className="hidden sm:block">
              ·
            </li>
            <li>17 marchés européens</li>
            <li aria-hidden="true" className="hidden sm:block">
              ·
            </li>
            <li>
              <Link
                href="/press/figaro"
                className="link-underline hover:text-[#faf9f5] [&::after]:bg-[#d4a27f]"
              >
                Vu dans Le Figaro →
              </Link>
            </li>
          </ul>
        </Container>

        <ShaderCanvas interactive />
      </div>
    </section>
  )
}
