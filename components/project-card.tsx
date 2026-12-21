import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import type { Project } from "@/lib/projects"

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project
  featured?: boolean
}) {
  return (
    <article className={`group ${featured ? "grid gap-6 md:grid-cols-2 md:items-center md:gap-10" : ""}`}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-card">
        {project.image ? (
          project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Kunjungi website ${project.title}`}
              className="absolute inset-0"
            >
              <Image
                src={project.image}
                alt={`Tampilan website ${project.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
          ) : (
            <Image
              src={project.image}
              alt={`Tampilan website ${project.title}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          )
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <p className="text-xs text-muted-foreground">Pratinjau {project.title}</p>
          </div>
        )}
      </div>

      <div className={featured ? "mt-5 md:mt-0" : "mt-5"}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl md:text-3xl">{project.title}</h3>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Buka ${project.title}`}
              className="mt-1 text-muted-foreground transition-colors group-hover:text-accent-foreground"
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          )}
        </div>
        <p className="mt-3 max-w-[60ch] text-sm leading-6 text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs text-accent-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
