import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Origin Vanilla",
    description: "Landing page dan katalog ekspor komoditas vanili, supaya calon pembeli mengenal produk dalam satu halaman.",
    tags: ["Website", "Katalog"],
    link: "https://vanilla-bean.lalacodestudio.my.id",
  },
  {
    title: "Website SMKN 1 Ciamis",
    description: "Website sekolah dengan CMS yang bisa diperbarui sendiri oleh admin, lengkap dengan virtual tour 360°.",
    tags: ["CMS", "Virtual Tour"],
    link: "",
  },
  {
    title: "KAI Employee Management System",
    description: "Sistem kepegawaian untuk absensi, jadwal shift, dan penggajian dalam satu dasbor.",
    tags: ["Sistem", "HR"],
    link: "",
  },
  {
    title: "MeatMap",
    description: "Platform langganan e-book wisata dalam beberapa bahasa, dengan pembayaran online terintegrasi.",
    tags: ["Platform", "Pembayaran"],
    link: "",
  },
  {
    title: "RMC (Rental Motor Ciamis)",
    description: "Sistem manajemen rental kendaraan dengan peran berbeda untuk admin, staf, dan pelanggan.",
    tags: ["Sistem", "Rental"],
    link: "",
  },
] as const

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Karya</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Proyek yang sudah dipakai nyata</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">Beberapa hasil kerja terbaru, dari website sekolah sampai sistem kepegawaian.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.title} className={`group ${index === 0 ? "md:col-span-2" : ""}`}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-card">
                <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                  <p className="text-xs text-muted-foreground">
                    TODO: Tambahkan screenshot asli untuk {project.title}
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl md:text-3xl">{project.title}</h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Buka ${project.title}`} className="mt-1 text-muted-foreground transition-colors group-hover:text-accent-foreground">
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  )}
                </div>
                <p className="mt-3 max-w-[60ch] text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs text-accent-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
