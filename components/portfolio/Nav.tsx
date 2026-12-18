"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { AnimatedLink } from "@/components/portfolio/AnimatedLink"
import { Container } from "@/components/portfolio/Container"
import { ThemeToggle } from "@/components/portfolio/ThemeToggle"
import { cn } from "@/lib/utils"

/** `section` : préfixe d'URL qui rend l'item actif. */
const links = [
  { href: "/projects", section: "/projects", label: "Projects" },
  { href: "/press/figaro", section: "/press", label: "Press" },
  { href: "/about", section: "/about", label: "About" },
]

export function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  // Sur la homepage, la nav est posée sur le hero sombre tant qu'elle le chevauche.
  const [overlay, setOverlay] = useState(pathname === "/")

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const hero = document.querySelector("[data-hero]")
      setOverlay(!!hero && hero.getBoundingClientRect().bottom > 72)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [pathname])

  return (
    <header
      className={cn(
        // Hauteur fixe de 64px, bordure comprise : le hero remonte d'exactement
        // autant (-mt-16), sans laisser apparaître 1px du fond de page en haut.
        "sticky top-0 z-50 h-16 border-b transition-colors duration-300",
        overlay
          ? cn(
              "border-transparent text-ivory [&_:focus-visible]:outline-kraft",
              // Verre sombre dès qu'on défile : le bas du hero ne se mêle pas aux liens.
              scrolled ? "bg-ink/55 backdrop-blur-md" : "bg-transparent"
            )
          : scrolled
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent bg-background"
      )}
    >
      <Container size="wide" className="flex h-full items-center justify-between">
        <AnimatedLink
          href="/"
          className="text-[15px] font-medium tracking-[-0.01em]"
        >
          Théo Noyon
        </AnimatedLink>

        <nav aria-label="Navigation principale" className="flex items-center gap-4 sm:gap-6">
          <ul className="flex items-center gap-4 sm:gap-6">
            {links.map(({ href, section, label }) => {
              const active = pathname === section || pathname.startsWith(`${section}/`)
              return (
                <li key={href}>
                  <AnimatedLink
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-sm",
                      overlay
                        ? active
                          ? "text-ivory"
                          : "text-ivory/75 hover:text-ivory"
                        : active
                          ? "text-foreground hover:text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {label}
                  </AnimatedLink>
                </li>
              )
            })}
          </ul>
          <ThemeToggle
            className={cn(
              "-mr-2",
              overlay && "text-ivory/75 hover:text-ivory"
            )}
          />
        </nav>
      </Container>
    </header>
  )
}
