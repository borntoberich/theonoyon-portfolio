import Link from "next/link"

import { AnimatedLink } from "@/components/portfolio/AnimatedLink"
import { Container } from "@/components/portfolio/Container"
import { Hero } from "@/components/portfolio/Hero"
import { ProjectCard, projectCardProps } from "@/components/portfolio/ProjectCard"
import { H2 } from "@/components/portfolio/Prose"
import { Reveal } from "@/components/portfolio/Reveal"
import { SectionBadge } from "@/components/portfolio/SectionBadge"
import { ShaderCanvas } from "@/components/portfolio/ShaderCanvas"
import { projects } from "@/content/projects"
import { site } from "@/lib/site"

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

/** Chiffres clés : chiffres d'entreprise tirés des case studies. */
const stats = [
  {
    value: "5,5 M€",
    label: "de contributions fournisseurs : processus Trade Marketing cartographié sur 17 marchés",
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

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-label="Chiffres clés" className="pb-8">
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
                      {stat.value}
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

      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-16 md:py-24">
        <Container size="wide">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionBadge index="01" label="Selected work" />
              <H2 id="projects-title" className="mt-4">
                Projects
              </H2>
            </div>
            <AnimatedLink
              href="/projects"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              All projects →
            </AnimatedLink>
          </Reveal>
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

      <section aria-labelledby="about-title" className="py-16 md:py-24">
        <Container size="wide">
          <Reveal className="grid gap-6 border-t border-border pt-12 md:grid-cols-[1fr_2fr] md:gap-12">
            <div>
              <SectionBadge index="02" label="About" />
              <H2 id="about-title" className="mt-4">
                About
              </H2>
            </div>
            <div className="md:pt-9">
              <p className="max-w-[640px] text-lg leading-[1.6] md:text-xl">
                Alternant Growth Marketing chez Manutan Group (17 pays), avec une expertise
                concrète en IA appliquée au marketing. Master KEDGE Strategic Branding &amp;
                Marketing, promotion 2027.
              </p>
              <p className="mt-6">
                <AnimatedLink href="/about">Read more →</AnimatedLink>
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="contact-title" className="px-2 pb-6 md:px-3">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#141413] text-[#faf9f5] [&_:focus-visible]:outline-[#d4a27f]">
          <ShaderCanvas params={{ dark: 0.85, seed: 1.7 }} showControl={false} className="opacity-50" />
          {/* Voile : lisibilité du titre et des lignes de contact. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(20_20_19/0.92)_0%,rgb(20_20_19/0.7)_55%,rgb(20_20_19/0.35)_100%)]"
          />
          <Container size="wide" className="py-16 md:py-28">
            <Reveal>
              <p className="font-mono text-[13px] tracking-[0.02em] text-[#faf9f5]/70">
                <span className="text-[#faf9f5]">03</span>
                <span aria-hidden="true"> / </span>
                <span className="sr-only"> — </span>
                Contact
              </p>
              <h2
                id="contact-title"
                className="mt-6 max-w-[900px] font-serif text-[40px] leading-[1.05] font-normal tracking-[-0.02em] md:text-[72px]"
              >
                Disponible en CDD ou CDI à partir de septembre 2027.
              </h2>

              <ul className="mt-14 border-t border-[#faf9f5]/20">
                {contactRows.map((row) => (
                  <li key={row.label} className="border-b border-[#faf9f5]/20">
                    <a
                      href={row.href}
                      {...row.attrs}
                      className="group flex items-center justify-between gap-6 py-5 md:py-7"
                    >
                      <span className="w-24 shrink-0 font-mono text-[12px] tracking-[0.02em] text-[#faf9f5]/75 uppercase md:w-40">
                        {row.label}
                      </span>
                      <span className="flex-1 truncate text-lg transition-colors duration-200 group-hover:text-[#d4a27f] md:text-3xl md:tracking-[-0.01em]">
                        {row.value}
                        {"note" in row && <span className="sr-only"> {row.note}</span>}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xl transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#d4a27f] motion-reduce:transition-none md:text-2xl"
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
