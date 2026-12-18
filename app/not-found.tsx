import type { Metadata } from "next"
import Link from "next/link"

import { AnimatedLink } from "@/components/portfolio/AnimatedLink"
import { Container } from "@/components/portfolio/Container"
import { h1Class } from "@/components/portfolio/Prose"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Page introuvable - Théo Noyon",
  robots: { index: false },
}

/** 404 dans la DA du site : badge de section, titre serif, trait kraft, liens utiles. */
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="py-20 md:py-32">
      <Container>
        <p className="font-mono text-[13px] tracking-[0.02em] text-muted-foreground">
          <span className="text-foreground">404</span>
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> - </span>
          Erreur
        </p>
        <h1 id="not-found-title" className={`${h1Class} mt-4`}>
          Cette page est introuvable.
        </h1>
        <p className="mt-6 max-w-[560px] text-muted-foreground">
          Le lien est peut-être incomplet, ou la page a été déplacée. Les projets, le parcours et le
          CV restent à portée de clic.
        </p>
        <span aria-hidden="true" className="mt-10 block h-px w-10 bg-accent" />
        <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <li>
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity duration-200 hover:opacity-85"
            >
              <span aria-hidden="true">←</span> Retour à l&apos;accueil
            </Link>
          </li>
          <li>
            <AnimatedLink href="/projects">Voir les projets</AnimatedLink>
          </li>
          <li>
            <AnimatedLink href="/about">À propos</AnimatedLink>
          </li>
          <li>
            <AnimatedLink external href={site.cv.href} download={site.cv.filename}>
              Télécharger le CV
            </AnimatedLink>
          </li>
        </ul>
      </Container>
    </section>
  )
}
