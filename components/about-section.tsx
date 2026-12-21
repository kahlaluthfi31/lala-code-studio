import { ArrowUpRight } from "lucide-react"

const principles = [
  ["Menganalisis masalah bisnis anda", "Kami mulai dari masalah bisnis dan merancang solusi yang tepat."],
  ["Komunikasi langsung dengan developer", "Anda berkomunikasi dengan orang yang mengerjakannya sehingga maksud dan tujuan bisnis Anda dapat difahami langsung."],
  ["Pantau progres kapan saja", "Lihat perkembangan website Anda langsung melalui link demo di setiap tahap."],
] as const

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Tentang</p>
          <h2 className="mt-4 max-w-lg font-serif text-4xl leading-tight md:text-5xl">Dikerjakan langsung, tanpa perantara</h2>
          <p className="mt-6 max-w-[60ch] text-base leading-7 text-muted-foreground">
            <span className="text-accent-foreground font-bold">Lala Code Studio</span> dibangun oleh <span className="text-accent-foreground">Kahla Luthfiyah Halim</span> seorang Full-Stack Developer serta merupakan mahasiswi prodi Sistem Informasi. Jadi dapat dipastikan semua kebutuhan bisnis Anda ditangani langsung oleh ahlinya.
          </p>
          <a
            href="https://portfolio-kahla.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-foreground transition-colors hover:text-foreground"
          >
            Lihat profil developer
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="border-t border-border">
          {principles.map(([title, description]) => (
            <article key={title} className="border-b border-border py-6">
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-6 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
