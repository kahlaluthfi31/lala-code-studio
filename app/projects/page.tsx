import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import Footer from "@/components/footer"
import Header from "@/components/header"
import ProjectCard from "@/components/project-card"
import { projects } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Semua Karya - Lala Code Studio",
  description: "Lihat semua proyek website, aplikasi, dan sistem yang telah dikerjakan Lala Code Studio.",
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke beranda
          </Link>
          <div className="mb-12 mt-10 md:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Portofolio</p>
            <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Semua karya kami</h1>
            <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
              Kumpulan website, aplikasi, dan sistem yang telah kami kerjakan.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
