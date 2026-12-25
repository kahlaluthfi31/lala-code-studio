import { getWhatsAppUrl } from "@/lib/contact"
import { HeroAnimation } from "@/components/hero-animation"

export default function HeroSection() {
  return (
    <section className="relative isolate grid overflow-hidden scroll-mt-24">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:inset-y-0 lg:right-[-12%] lg:left-auto lg:w-[90%] lg:overflow-visible">
        <HeroAnimation />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/55 to-background/90 lg:hidden"
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative z-10 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Jasa Pembuatan Website</p>
            <h1 className="max-w-xl font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
              Website yang bekerja untuk bisnis Anda.
            </h1>
            <p className="max-w-[60ch] text-base leading-7 text-muted-foreground md:text-lg">
              Tampil meyakinkan di mata calon pelanggan, mudah ditemukan di Google dan siap bekerja untuk Anda 24/7.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={getWhatsAppUrl("Halo Lala, saya tertarik untuk memulai proyek.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#6D28D9]"
              >
                Mulai Proyek
              </a>
              <a href="#projects" className="border-b border-foreground/50 py-1 text-sm transition-colors hover:border-primary hover:text-accent-foreground">
                Lihat Karya
              </a>
            </div>
            <p className="text-xs text-muted-foreground">Khusus 5 proyek pertama DISKON 50%</p>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
