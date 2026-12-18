import Link from "next/link"

import { ProjectBadge } from "@/components/portfolio/ProjectBadge"
import type { Project } from "@/content/projects"

/**
 * Card cliquable (pattern « stretched link ») : le nom accessible du lien
 * reste le titre, mais toute la surface est cliquable.
 * Sert aux projets comme à la presse.
 */
export function ProjectCard({
  href,
  tag,
  title,
  summary,
  meta,
  tags,
  headingLevel: Heading = "h3",
  featured = false,
}: {
  href: string
  tag: string
  title: string
  summary: string
  meta: string
  tags?: string[]
  headingLevel?: "h2" | "h3"
  /** Carte mise en avant (homepage) : titre plus grand. */
  featured?: boolean
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-transparent bg-card p-8 md:p-10 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-ring motion-reduce:hover:translate-y-0">
      <div className="flex items-center justify-between">
        <ProjectBadge>{tag}</ProjectBadge>
        <span
          aria-hidden="true"
          className="text-muted-foreground transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent-text motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        >
          →
        </span>
      </div>

      <Heading
        className={
          featured
            ? "mt-6 max-w-[820px] font-serif text-[28px] leading-[1.15] font-normal tracking-[-0.02em] md:text-[40px]"
            : "mt-5 font-serif text-[24px] leading-[1.2] font-normal tracking-[-0.01em] md:text-[28px]"
        }
      >
        <Link href={href} className="focus-visible:outline-none">
          <span aria-hidden="true" className="absolute inset-0 rounded-2xl" />
          {title}
        </Link>
      </Heading>

      {/* Petite barre d'accent sous le titre : visible partout (tactile compris), s'allonge au survol. */}
      <span
        aria-hidden="true"
        className="mt-4 block h-px w-10 bg-accent transition-[width] duration-300 ease-out group-hover:w-16 group-has-[a:focus-visible]:w-16 motion-reduce:transition-none"
      />

      <p className={featured ? "mt-4 max-w-[720px] text-muted-foreground md:text-lg" : "mt-3 text-muted-foreground"}>
        {summary}
      </p>

      <div className="mt-auto flex flex-col pt-8 gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground">{meta}</p>
        {tags && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13px] tracking-[0.02em] text-muted-foreground">
            {tags.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

/** Props de card pour un projet. */
export function projectCardProps(project: Project) {
  return {
    href: `/projects/${project.slug}`,
    tag: project.tag,
    title: project.title,
    summary: project.summary,
    meta: `${project.org} · ${project.date}`,
    tags: project.tags,
  }
}
