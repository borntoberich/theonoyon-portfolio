import type { Viewport } from "next"
import Link from "next/link"

import { AnimatedLink } from "@/components/portfolio/AnimatedLink"
import { Container } from "@/components/portfolio/Container"
import { CountUp } from "@/components/portfolio/CountUp"
import { Hero } from "@/components/portfolio/Hero"
import { ProjectCard, projectCardProps } from "@/components/portfolio/ProjectCard"
import { Manifesto } from "@/components/portfolio/Manifesto"
import { H2 } from "@/components/portfolio/Prose"
import { Reveal } from "@/components/portfolio/Reveal"
import { SectionBadge } from "@/components/portfolio/SectionBadge"
import { ShaderCanvas } from "@/components/portfolio/ShaderCanvas"
import { SplitReveal } from "@/components/portfolio/SplitReveal"
import { projects } from "@/content/projects"
import { palette } from "@/lib/palette"
import { site, siteUrl } from "@/lib/site"

// Barre du navigateur mobile teintée comme le hero : l'écran reste sombre d'un bord à l'autre.
export const viewport: Viewport = { themeColor: palette.ink }

const contactRows = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: "→", attrs: {} },
  {
    label: "LinkedIn",
    value: site.linkedin.label,
    href: site.linkedin.href,
    icon: "↗",
    attrs: { target: "_blank", rel: "noopener noreferrer" },
    note: "(nouvel onglet)",
  },
  {
    label: "CV",
    value: "Download CV",
    href: site.cv.href,
    icon: "↓",
    attrs: { download: site.cv.filename },
  },
]

/**
 * Fiche « Person » pour les moteurs de recherche (schema.org, JSON-LD).
 * Invisible à l'écran : uniquement dans le code source de la page.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: "Alternant Campaign & Trade Marketing",
  description:
    "Junior GTM & Marketing Operations. Je conçois et déploie des workflows IA appliqués au marketing dans un environnement multi-marchés.",
  worksFor: { "@type": "Organization", name: "Manutan Group" },
  affiliation: { "@type": "CollegeOrUniversity", name: "KEDGE Business School" },
  address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
  sameAs: [site.linkedin.href],
}

/** Chiffres clés : chiffres d'entreprise tirés des case studies. */
const stats = [
  {
    value: "17 marchés",
    label: "couverts par le processus Trade Marketing que j'ai cartographié, avec plus de 200 fournisseurs",
    href: "/projects/automation-ia",
  },
  {
    value: "≈ 135 h",
    label: "gagnées par an sur le contrôle des animations trade, déployé sur 17 sites",
    href: "/projects/quality-control",
  },
  {
    value: "≈ 1 h",
    label: "économisée par brief content grâce à un agent IA intégré au workflow",
    href: "/projects/agent-ia",
  },
]

/** Ligne-manifeste, reprise de la page About. */
const manifesto =
  "Mon terrain de jeu : l'IA appliquée au marketing en environnement enterprise. Pas les démos et les slides d'inspiration - la production réelle, avec ses contraintes de scale, d'adoption et de fiabilité."

const facts = [
  { label: "Currently", value: "Alternant Campaign & Trade Marketing\u00a0· Manutan Group (17\u00a0pays)" },
  { label: "Education", value: "Master KEDGE Strategic Branding & Marketing\u00a0· 2027" },
  { label: "Based in", value: "Paris" },
]

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Échappe « < » : le contenu ne peut pas fermer la balise script.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />

      <section aria-label="Chiffres clés" className="pt-12 pb-8 md:pt-16">
        <Container size="wide">
          <ul className="grid border-y border-border md:grid-cols-3">
            {stats.map((stat, i) => (
              <li
                key={stat.href}
                className="border-border max-md:not-first:border-t md:not-first:border-l"
              >
                <Reveal delay={i * 0.08} className="h-full">
                  <Link
                    href={stat.href}
                    className={`group flex h-full flex-col gap-3 py-8 ${i === 0 ? "md:pr-8" : "md:px-8"}`}
                  >
                    <span className="font-serif text-[48px] leading-none font-normal tracking-[-0.03em] md:text-[60px]">
                      <CountUp value={stat.value} />
                    </span>
                    <span className="text-muted-foreground">{stat.label}</span>
                    <span className="mt-auto pt-2 font-mono text-[13px] tracking-[0.02em] text-muted-foreground transition-colors duration-200 group-hover:text-accent-text">
                      Case study <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-title"
        className="scroll-mt-20 py-16 md:py-24"
      >
        <Container size="wide">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionBadge index="01" label="Selected work" />
              <H2 id="projects-title" className="mt-4">
                <SplitReveal>Projects</SplitReveal>
              </H2>
            </div>
            <Reveal delay={0.2}>
              <AnimatedLink
                href="/projects"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                All projects →
              </AnimatedLink>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal
                key={project.slug}
                delay={(i % 2) * 0.08}
                className={i === 0 ? "h-full lg:col-span-2" : "h-full"}
              >
                <ProjectCard {...projectCardProps(project)} featured={i === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="about-title" className="py-16 md:py-28">
        <Container size="wide">
          <div className="grid gap-8 border-t border-border pt-12 md:grid-cols-[1fr_2fr] md:gap-12">
            <div>
              <SectionBadge index="02" label="About" />
              <H2 id="about-title" className="mt-4">
                <SplitReveal>About</SplitReveal>
              </H2>
            </div>
            <div className="md:pt-9">
              <Manifesto
                text={manifesto}
                className="font-serif text-[22px] leading-[1.4] font-normal tracking-[-0.01em] text-pretty md:text-[38px] md:leading-[1.25] md:tracking-[-0.015em] lg:text-[44px]"
              />
              <Reveal>
                <dl className="mt-14 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-[12px] tracking-[0.02em] text-muted-foreground uppercase">
                        {fact.label}
                      </dt>
                      <dd className="mt-2">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-10">
                  <AnimatedLink href="/about">Read more →</AnimatedLink>
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="contact-title" className="px-2 pb-6 md:px-3">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-ink text-ivory [&_:focus-visible]:outline-kraft">
          <ShaderCanvas
            params={{ dark: 0.85, seed: 1.7 }}
            showControl={false}
            className="opacity-50"
          />
          {/* Voile : lisibilité du titre et des lignes de contact. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(20_20_19/0.92)_0%,rgb(20_20_19/0.7)_55%,rgb(20_20_19/0.35)_100%)]"
          />
          <Container size="wide" className="py-16 md:py-28">
            <p className="font-mono text-[13px] tracking-[0.02em] text-ivory/70">
              <span className="text-ivory">03</span>
              <span aria-hidden="true"> / </span>
              <span className="sr-only"> — </span>
              Contact
            </p>
            <h2
              id="contact-title"
              className="mt-6 max-w-[900px] font-serif text-[40px] leading-[1.05] font-normal tracking-[-0.02em] md:text-[72px]"
            >
              <SplitReveal>Disponible en CDD ou CDI à partir de septembre 2027.</SplitReveal>
            </h2>

            <Reveal delay={0.3}>
              <ul className="mt-14 border-t border-ivory/20">
                {contactRows.map((row) => (
                  <li key={row.label} className="border-b border-ivory/20">
                    <a
                      href={row.href}
                      {...row.attrs}
                      className="group flex items-center justify-between gap-6 py-5 md:py-7"
                    >
                      <span className="w-24 shrink-0 font-mono text-[12px] tracking-[0.02em] text-ivory/75 uppercase md:w-40">
                        {row.label}
                      </span>
                      <span className="flex-1 truncate text-lg transition-colors duration-200 group-hover:text-kraft md:text-3xl md:tracking-[-0.01em]">
                        {row.value}
                        {"note" in row && <span className="sr-only"> {row.note}</span>}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xl transition-transform duration-200 group-hover:translate-x-1 group-hover:text-kraft motion-reduce:transition-none md:text-2xl"
                      >
                        {row.icon}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </div>
      </section>
    </>
  )
}
