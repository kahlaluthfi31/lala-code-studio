import { EMAIL_ADDRESS, getWhatsAppUrl } from "@/lib/contact"

export default function Footer() {
  const menu = [
    ["Layanan", "/#services"],
    ["Karya", "/projects"],
    ["Proses", "/#process"],
    ["Harga", "/#pricing"],
    ["Tentang", "/#about"],
  ]

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg">Lala Code Studio</p>
            <p className="mt-3 text-sm text-muted-foreground">Jasa pembuatan website dan sistem · Ciamis, Jawa Barat</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-accent-foreground">Menerima proyek baru</p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Menu</p>
            <ul className="mt-4 space-y-3">
              {menu.map(([label, href]) => (
                <li key={href}><a href={href} className="text-sm transition-colors hover:text-accent-foreground">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Kontak</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={`mailto:${EMAIL_ADDRESS}`} className="transition-colors hover:text-accent-foreground">Email</a></li>
              <li><a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent-foreground">WhatsApp</a></li>
              <li><a href="/projects" className="transition-colors hover:text-accent-foreground">Portofolio</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">© 2026 Lala Code Studio</p>
        </div>
      </div>
    </footer>
  )
}
