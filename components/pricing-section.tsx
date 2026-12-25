"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { getWhatsAppUrl } from "@/lib/contact"
import { pricingServices } from "@/lib/pricing"

export default function PricingSection() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0)
  const [slideDirection, setSlideDirection] = useState<"forward" | "backward">("forward")
  const activeService = pricingServices[activeServiceIndex]

  function selectService(index: number) {
    if (index === activeServiceIndex) return

    setSlideDirection(index > activeServiceIndex ? "forward" : "backward")
    setActiveServiceIndex(index)
  }

  return (
    <section id="pricing" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Layanan &amp; Harga</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Pilih layanan sesuai kebutuhan</h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
            {activeService.description} Butuh bantuan menentukan paket?{" "}
            <a
              href={getWhatsAppUrl("Halo Lala, saya ingin bercerita tentang kebutuhan proyek saya.")}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-blue-500"
            >
              Hubungi kami
            </a>{" "}
            langsung.
          </p>
          <p className="mt-5 inline-flex rounded-full bg-secondary px-4 py-2 text-sm text-accent-foreground">
            Diskon 30% untuk 5 klien pertama
          </p>
        </div>

        <div className="pricing-tabs-scroll mx-auto mt-8 max-w-2xl overflow-x-auto">
          <div
            className="relative grid min-w-[640px] grid-cols-4 rounded-full border border-border bg-card p-1"
            role="tablist"
            aria-label="Pilih jenis layanan"
            onKeyDown={(event) => {
              let nextIndex = activeServiceIndex

              if (event.key === "ArrowRight") {
                nextIndex = (activeServiceIndex + 1) % pricingServices.length
              } else if (event.key === "ArrowLeft") {
                nextIndex = (activeServiceIndex - 1 + pricingServices.length) % pricingServices.length
              } else if (event.key === "Home") {
                nextIndex = 0
              } else if (event.key === "End") {
                nextIndex = pricingServices.length - 1
              } else {
                return
              }

              event.preventDefault()
              selectService(nextIndex)
              event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus()
            }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-full bg-primary transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${activeServiceIndex * 100}%)` }}
            />
            {pricingServices.map((service, index) => (
              <button
                key={service.id}
                id={`pricing-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={index === activeServiceIndex}
                aria-controls={`pricing-panel-${service.id}`}
                tabIndex={index === activeServiceIndex ? 0 : -1}
                onClick={() => selectService(index)}
                className={`relative z-10 rounded-full px-2 py-3 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                  index === activeServiceIndex ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {service.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={activeService.id}
          id={`pricing-panel-${activeService.id}`}
          role="tabpanel"
          aria-labelledby={`pricing-tab-${activeService.id}`}
          tabIndex={0}
          className={`pricing-panel-enter-${slideDirection} mt-10 grid items-stretch gap-6 lg:grid-cols-3`}
        >
          {activeService.packages.map((item) => (
            <article
              key={item.name}
              className={`relative flex h-full min-h-[520px] flex-col rounded-xl bg-card p-7 ${
                item.featured ? "border-2 border-primary" : "border border-border"
              }`}
            >
              {item.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground">
                  Paling disarankan
                </span>
              )}
              <h3 className="font-serif text-3xl">Paket {item.name}</h3>
              <div className="mt-6 border-y border-border py-5">
                {item.regularPrice && (
                  <p className="text-sm text-muted-foreground">
                    <span className="line-through">{item.regularPrice}</span>
                    <span className="ml-2 text-xs">Harga normal</span>
                  </p>
                )}
                <p className={`${item.promoPrice ? "mt-1" : ""} font-serif text-3xl`}>
                  {item.promoPrice ?? "Konsultasi"}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-foreground" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <a
                  href={getWhatsAppUrl(`Halo Lala, saya tertarik dengan paket ${item.name} ${activeService.label}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex w-full justify-center rounded-full px-5 py-3 text-sm font-medium ${
                    item.featured
                      ? "bg-primary text-primary-foreground hover:bg-[#6D28D9]"
                      : "border border-border hover:border-accent-foreground hover:text-accent-foreground"
                  }`}
                >
                  Tanya lewat WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
