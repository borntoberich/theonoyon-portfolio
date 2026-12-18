import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { palette } from "@/lib/palette"

export const ogSize = { width: 1200, height: 630 }
export const ogAlt = "Théo Noyon - Junior GTM & Marketing Operations"

/** Charge un TTF depuis Google Fonts au build (Satori ne lit pas le woff2). */
async function loadGoogleFont(family: string, weight: number, axes = "wght", values = `${weight}`) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replace(" ", "+")}:${axes}@${values}`
  ).then((res) => res.text())
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
  if (!url) throw new Error(`Font not found: ${family} ${weight}`)
  return fetch(url).then((res) => res.arrayBuffer())
}

/**
 * Satori mesure mal l'espace qui suit certains glyphes (g, s, t…).
 * L'espace insécable n'a pas ce défaut.
 */
const nbsp = (text: string) => text.replaceAll(" ", "\u00a0")

const { ink, muted, kraftDeep: accent, kraft, ivory, line } = palette

/** Fraunces en version « soft » (titres du site). */
const loadSerif = () => loadGoogleFont("Fraunces", 400, "SOFT,wght", "100,400")

/** Fond du hero : image fixe du shader génératif (lib/shader.ts), rendue en 1200 × 630. */
async function loadHeroTexture() {
  const file = await readFile(join(process.cwd(), "assets/og-hero-texture.jpg"))
  return `data:image/jpeg;base64,${file.toString("base64")}`
}

/** Reprend le hero de l'accueil : fond génératif sombre, nom en capitales serif. */
export async function renderHomeOgImage() {
  const [regular, mono, serif, texture] = await Promise.all([
    loadGoogleFont("Geist", 400),
    loadGoogleFont("Geist Mono", 400),
    loadSerif(),
    loadHeroTexture(),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 64px 46px",
          backgroundColor: ink,
          fontFamily: "Geist",
          color: ivory,
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendu Satori, pas une page */}
        <img
          src={texture}
          alt=""
          width={ogSize.width}
          height={ogSize.height}
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        {/* Voile central : le nom reste lisible même en vignette (dégradé SVG,
            le radial-gradient CSS de Satori laisse un cadre visible). */}
        <svg
          width={ogSize.width}
          height={ogSize.height}
          viewBox={`0 0 ${ogSize.width} ${ogSize.height}`}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <radialGradient id="veil" cx="50%" cy="50%" r="72%">
              <stop offset="0" stopColor={ink} stopOpacity="0.74" />
              <stop offset="0.55" stopColor={ink} stopOpacity="0.44" />
              <stop offset="1" stopColor={ink} stopOpacity="0.14" />
            </radialGradient>
          </defs>
          <rect width={ogSize.width} height={ogSize.height} fill="url(#veil)" />
        </svg>

        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(20,20,19,0.6)",
              fontFamily: "Geist Mono",
              fontSize: 20,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: kraft }} />
            {nbsp("Disponible · septembre 2027")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Fraunces",
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
            }}
          >
            {nbsp("Junior GTM & Marketing Operations")}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontFamily: "Fraunces",
              fontSize: 132,
              lineHeight: 1,
              letterSpacing: "-0.01em",
            }}
          >
            TH<span style={{ color: kraft }}>É</span>
            {nbsp("O NOYON")}
          </div>
          <div
            style={{
              display: "flex",
              width: 96,
              height: 2,
              marginTop: 30,
              backgroundColor: "rgba(250,249,245,0.7)",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 28,
              fontSize: 27,
              lineHeight: 1.4,
              color: "rgba(250,249,245,0.88)",
            }}
          >
            {wrapLines(
              "Je conçois et déploie des workflows IA appliqués au marketing dans un environnement multi-marchés.",
              54
            ).map((line) => (
              <span key={line}>{nbsp(line)}</span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Geist Mono",
            fontSize: 19,
            color: "rgba(250,249,245,0.78)",
          }}
        >
          <span>{nbsp("Manutan Group · 17 marchés européens · Vu dans Le Figaro")}</span>
          <span>theonoyon-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
        { name: "Fraunces", data: serif, weight: 400, style: "normal" },
      ],
    }
  )
}

/**
 * Convertit une image Satori (PNG) en JPEG : le fond génératif ferait peser le
 * PNG près de 1 Mo, trop pour certains aperçus de lien (WhatsApp notamment).
 */
export async function toJpeg(image: ImageResponse) {
  const { default: sharp } = await import("sharp")
  const png = Buffer.from(await image.arrayBuffer())
  const jpeg = await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toBuffer()
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } })
}

/** Coupe un texte en lignes d'au plus `max` caractères (Satori ne renvoie pas à la ligne avec des espaces insécables). */
function wrapLines(text: string, max: number) {
  // Un nombre reste collé au mot qui le suit (« 20 euros », « 25 ans »).
  return text.replace(/(\d) /g, "$1\u00a0").split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1)
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
    return lines
  }, [])
}

/** Image de partage d'une page de contenu (case study, presse) : même langage que l'image principale. */
export async function renderArticleOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const [regular, semibold, mono] = await Promise.all([
    loadGoogleFont("Geist", 400),
    loadGoogleFont("Geist", 600),
    loadGoogleFont("Geist Mono", 400),
  ])
  const serif = await loadSerif()

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px 44px",
          backgroundColor: ivory,
          fontFamily: "Geist",
          color: ink,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 30, color: accent }}>
            {nbsp(eyebrow)}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontFamily: "Fraunces",
              fontSize: 76,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.12,
            }}
          >
            {wrapLines(title, 30).map((line) => (
              <span key={line}>{nbsp(line)}</span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 22,
            borderTop: `1.5px solid ${line}`,
            fontSize: 26,
            color: muted,
          }}
        >
          <div style={{ display: "flex" }}>
            Th<span style={{ color: accent }}>é</span>
            {nbsp("o Noyon")}
          </div>
          <span>theonoyon-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
        { name: "Fraunces", data: serif, weight: 400, style: "normal" },
      ],
    }
  )
}
