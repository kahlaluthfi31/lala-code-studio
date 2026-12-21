const steps = [
  ["01", "Diskusi", "Kami pahami tujuan, masalah bisnis dan target pengguna Anda, lalu sepakati batasan proyek, harga dan jadwal di awal."],
  ["02", "Rancang", "Kami susun struktur halaman dan tampilan, lalu Anda setujui sebelum lanjut."],
  ["03", "Bangun", "Website mulai dikerjakan dan Anda bisa memantau progresnya melalui link demo."],
  ["04", "Rilis & Rawat*", "Pengujian, peluncuran dan pendampingan setelah website online."],
] as const

export default function WorkflowSection() {
  return (
    <section id="process" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Proses</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Alur kerja kami</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">Empat langkah yang jelas agar Anda mengetahui progress website Anda.</p>
        </div>

        <div className="relative grid gap-10 md:grid-cols-4 md:gap-8">
          <div className="absolute left-0 right-0 top-6 hidden border-t border-border md:block" />
          {steps.map(([number, title, description]) => (
            <article key={number} className="relative border-l border-border pl-6 md:border-l-0 md:pl-0">
              <span className="relative z-10 inline-flex h-12 items-center font-serif text-4xl text-accent-foreground md:bg-background md:pr-4">
                {number}
              </span>
              <h3 className="mt-5 font-serif text-2xl">{title}</h3>
              <p className="mt-3 max-w-[40ch] text-sm leading-6 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-muted-foreground">
          *Syarat dan ketentuan berlaku
        </p>
      </div>
    </section>
  )
}
