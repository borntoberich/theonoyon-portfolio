import { AnimatedLink } from "@/components/portfolio/AnimatedLink"
import { Container } from "@/components/portfolio/Container"
import { SplitReveal } from "@/components/portfolio/SplitReveal"
import { ThemeToggle } from "@/components/portfolio/ThemeToggle"
import { site } from "@/lib/site"

const label = "font-mono text-[12px] tracking-[0.02em] text-muted-foreground uppercase"

/** Footer signature : liens utiles, puis le nom en serif sur toute la largeur. */
export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <Container size="wide" className="pt-14 md:pt-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="text-lg font-medium">Junior GTM &amp; Marketing Operations</p>
            <p className="mt-2 text-muted-foreground">Paris · Disponible en septembre 2027</p>
          </div>

          <nav aria-label="Pied de page">
            <p className={label}>Navigation</p>
            <ul className="mt-4 space-y-2">
              <li>
                <AnimatedLink href="/projects">Projects</AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="/press/figaro">Press</AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="/about">About</AnimatedLink>
              </li>
            </ul>
          </nav>

          <div>
            <p className={label}>Contact</p>
            <ul className="mt-4 space-y-2">
              <li>
                <AnimatedLink external href={`mailto:${site.email}`}>
                  Email
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink
                  external
                  href={site.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn<span className="sr-only"> (nouvel onglet)</span>
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink external href={site.cv.href} download={site.cv.filename}>
                  Download CV
                </AnimatedLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Signature : le nom remplit toute la largeur (unité cqw). */}
        <div className="@container mt-16 md:mt-24">
          <p
            aria-hidden="true"
            className="font-serif leading-[0.78] font-normal tracking-[-0.045em] whitespace-nowrap select-none"
            style={{ fontSize: "18.8cqw" }}
          >
            <SplitReveal>
              <span className="split-w">
                <span className="split-i" style={{ "--i": 0 } as React.CSSProperties}>
                  Th<span className="text-accent-text">é</span>o
                </span>
              </span>{" "}
              <span className="split-w">
                <span className="split-i" style={{ "--i": 1 } as React.CSSProperties}>
                  Noyon
                </span>
              </span>
            </SplitReveal>
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between gap-6 border-t border-border py-6">
          <p className="text-sm text-muted-foreground">© 2026 Théo Noyon</p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground">Built with Next.js</p>
            <ThemeToggle className="-mr-2" />
          </div>
        </div>
      </Container>
    </footer>
  )
}
