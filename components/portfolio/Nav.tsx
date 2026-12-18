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
        "sticky top-0 z-50 border-b transition-colors duration-300",
        overlay
          ? cn(
              "border-transparent text-[#faf9f5] [&_:focus-visible]:outline-[#d4a27f]",
              // Verre sombre dès qu'on défile : le bas du hero ne se mêle pas aux liens.
              scrolled ? "bg-[#141413]/55 backdrop-blur-md" : "bg-transparent"
            )
          : scrolled
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent bg-background"
      )}
    >
      <Container size="wide" className="flex h-16 items-center justify-between">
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
                          ? "text-[#faf9f5]"
                          : "text-[#faf9f5]/75 hover:text-[#faf9f5]"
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
              overlay && "text-[#faf9f5]/75 hover:text-[#faf9f5]"
            )}
          />
        </nav>
      </Container>
    </header>
  )
}
