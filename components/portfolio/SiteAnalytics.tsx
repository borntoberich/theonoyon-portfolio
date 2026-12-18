"use client"

import { pageview } from "@vercel/analytics"
import { Analytics } from "@vercel/analytics/next"
import { useEffect } from "react"

/**
 * Vercel Web Analytics : sans cookie, donc sans bandeau de consentement.
 * Les téléchargements de PDF (CV, rapport) sont comptés comme des pages vues
 * sur leur propre chemin (ex. « /cv.pdf ») : l'offre gratuite de Vercel
 * n'inclut pas les événements personnalisés.
 */
export function SiteAnalytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Clic gauche, ou clic molette (ouverture dans un nouvel onglet).
      if (event.type === "auxclick" && event.button !== 1) return
      const link = (event.target as Element | null)?.closest?.("a[href]")
      if (!(link instanceof HTMLAnchorElement)) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || !url.pathname.endsWith(".pdf")) return
      pageview({ route: url.pathname, path: url.pathname })
    }
    document.addEventListener("click", onClick)
    document.addEventListener("auxclick", onClick)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("auxclick", onClick)
    }
  }, [])

  return <Analytics />
}
