import { ArrowRight } from "lucide-react"

const services = [
  ["01", "Website & Aplikasi Web", "Company profile, landing page, sampai aplikasi web lengkap."],
  ["02", "Sistem Bisnis & Otomasi", "Absensi, stok, pesanan, laporan. Pekerjaan berulang kami pindahkan ke sistem, supaya tim Anda fokus ke hal yang lebih penting."],
  ["03", "Integrasi AI", "Chatbot, ringkasan otomatis, pengolahan dokumen. AI dipasang di titik yang benar-benar menghemat waktu, bukan sekadar tempelan."],
] as const

export default function FeaturesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Layanan</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Apa yang bisa kami bangun untuk Anda</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">Dari halaman sederhana sampai sistem yang dipakai tim setiap hari.</p>
        </div>

        <div className="border-t border-border">
          {services.map(([number, title, description]) => (
            <article key={number} className="group grid gap-4 border-b border-border py-8 md:grid-cols-[120px_280px_1fr] md:items-start md:gap-8">
              <span className="font-serif text-3xl text-accent-foreground">{number}</span>
              <h3 className="font-serif text-2xl transition-colors group-hover:text-accent-foreground">{title}</h3>
              <div className="flex items-start justify-between gap-6">
                <p className="max-w-[60ch] text-base leading-7 text-muted-foreground">{description}</p>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
