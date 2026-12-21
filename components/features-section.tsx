import { ArrowRight } from "lucide-react"

const services = [
  ["01", "Website & Aplikasi Web", "Company profile, landing page penjualan, website portofolio, katalog produk online, booking atau reservasi, toko online."],
  ["02", "Sistem Bisnis & Otomasi", "Kasir dan stok barang, absensi dan slip gaji, invoice dan laporan penjualan."],
  ["03", "Integrasi AI", "Live chat di website, chatbot untuk menjawab pertanyaan umum pelanggan, serta otomasi untuk meneruskan chat dan pesanan ke WhatsApp, spreadsheet atau dashboard Anda."],
] as const

export default function FeaturesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Layanan</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Apa yang bisa kami bangun untuk Anda</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">Dimulai dari halaman sederhana hingga sistem yang digunakan setiap hari.</p>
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
