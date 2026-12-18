import type { NextConfig } from "next"

/**
 * Politique de sécurité du contenu : tout est servi par le site lui-même
 * (polices next/font, images, Vercel Analytics). 'unsafe-inline' reste
 * nécessaire aux scripts inline de Next.js et de next-themes sur un site
 * statique (les nonces imposeraient un rendu dynamique à chaque visite).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ")

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
]

// Pas de CSP en développement (rechargement à chaud) ni sur les déploiements
// de preview Vercel (la barre d'outils Vercel y charge des scripts externes).
const withCsp = process.env.NODE_ENV !== "development" && process.env.VERCEL_ENV !== "preview"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Pages uniquement : les PDF (CV, rapport) s'ouvrent dans la visionneuse
      // du navigateur, qu'une CSP stricte peut bloquer.
      ...(withCsp
        ? [
            {
              source: "/:path((?!.*\\.pdf$).*)",
              headers: [{ key: "Content-Security-Policy", value: contentSecurityPolicy }],
            },
          ]
        : []),
    ]
  },
}

export default nextConfig
