import type { Metadata, Viewport } from "next"
import { Fraunces, Geist, Geist_Mono } from "next/font/google"

import { Footer } from "@/components/portfolio/Footer"
import { Nav } from "@/components/portfolio/Nav"
import { Providers } from "@/components/portfolio/Providers"
import { SiteAnalytics } from "@/components/portfolio/SiteAnalytics"
import { pageMetadata } from "@/lib/metadata"
import { palette } from "@/lib/palette"
import { site, siteUrl } from "@/lib/site"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT"],
  display: "swap",
})

// Mono : petites étiquettes uniquement, pas de préchargement (laisse la bande
// passante aux polices du hero, éléments les plus visibles au chargement).
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  ...pageMetadata({
    title: "Théo Noyon - Junior GTM & Marketing Operations",
    description:
      "Alternant Campaign & Trade Marketing chez Manutan Group, expertise concrète en IA appliquée au marketing multi-marchés. Master KEDGE 2027.",
    path: "/",
  }),
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: palette.darkBackground },
    { media: "(prefers-color-scheme: light)", color: palette.ivory },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}
    >
      <body className="flex min-h-svh flex-col antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm"
          >
            Aller au contenu
          </a>
          <Nav />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
        <SiteAnalytics />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  )
}
