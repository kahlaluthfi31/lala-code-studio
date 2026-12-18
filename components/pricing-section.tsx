import { Check } from "lucide-react"
import { getWhatsAppUrl } from "@/lib/contact"
import { pricingPackages, promoPricing } from "@/lib/pricing"

export default function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Harga</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Harga yang jelas, tanpa kejutan</h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
            Pilih paket yang paling dekat dengan kebutuhan Anda. Butuh yang lebih spesifik? <a
              href={getWhatsAppUrl("Halo Lala, saya ingin bercerita tentang kebutuhan proyek saya.")}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-blue-500"
            >
              Hubungi kami
            </a> langsung.
          </p>
          <div className="mt-6 inline-flex rounded-full bg-secondary px-4 py-2 text-sm text-accent-foreground">
            {promoPricing.banner}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Sisa {promoPricing.remainingSlots} dari {promoPricing.totalSlots} slot promo.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPackages.map((item) => (
            <article
              key={item.name}
              className={`relative flex min-h-[520px] flex-col rounded-xl bg-card p-7 ${"featured" in item && item.featured ? "border-2 border-primary" : "border border-border"
                }`}
            >
              {"featured" in item && item.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground">
                  Paling dipilih
                </span>
              )}
              <h3 className="font-serif text-3xl">{item.name}</h3>
              <p className="mt-3 min-h-[48px] text-sm leading-6 text-muted-foreground">{item.description}</p>
              <div className="mt-6 border-y border-border py-5">
                <p className="text-sm text-muted-foreground">
                  <span className="line-through">{item.regularPrice}</span>
                  <span className="ml-2 text-xs">normal</span>
                </p>
                <p className="mt-1 font-serif text-3xl">
                  {item.name === "Sistem Custom" ? "mulai " : ""}
                  {item.promoPrice}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppUrl(`Halo Lala, saya tertarik dengan paket ${item.name}.`)}
                target="_blank"
                rel="noreferrer"
                className={`mt-auto inline-flex justify-center rounded-full px-5 py-3 text-sm font-medium ${"featured" in item && item.featured
                  ? "bg-primary text-primary-foreground hover:bg-[#6D28D9]"
                  : "border border-border hover:border-accent-foreground hover:text-accent-foreground"
                  }`}
              >
                {item.action}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Harga di atas sudah termasuk diskon peluncuran. Domain dan hosting dihitung terpisah sesuai kebutuhan.
        </p>
      </div>
    </section>
  )
}
