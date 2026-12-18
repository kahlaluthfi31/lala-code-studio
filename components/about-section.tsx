const principles = [
  ["Bisnis dulu, kode kemudian", "Kami mulai dari masalah Anda, bukan dari teknologi yang sedang tren."],
  ["Kode yang rapi", "Mudah dirawat dan dikembangkan, bahkan oleh developer lain."],
  ["Siap berkembang", "Dibangun supaya tetap lancar saat pengunjung dan fitur bertambah."],
] as const

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Tentang</p>
          <h2 className="mt-4 max-w-lg font-serif text-4xl leading-tight md:text-5xl">Dikerjakan langsung, tanpa perantara</h2>
          <p className="mt-6 max-w-[60ch] text-base leading-7 text-muted-foreground">
            Lala Code Studio dijalankan oleh Kahla Luthfiyah Halim, full-stack developer dan AI engineer dari Ciamis. Anda berbicara langsung dengan orang yang menulis kodenya, jadi kebutuhan Anda tidak hilang di tengah jalan.
          </p>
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
