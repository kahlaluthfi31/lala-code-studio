import { ClipboardCheck, Code2, Mail, MessageCircle } from "lucide-react"
import { EMAIL_ADDRESS, getWhatsAppUrl } from "@/lib/contact"

export default function CTASection() {
  const steps = [
    { label: "Ceritakan ide Anda", icon: MessageCircle },
    { label: "Dapatkan saran dan rincian biaya", icon: ClipboardCheck },
    { label: "Website mulai dikerjakan", icon: Code2 },
  ]

  return (
    <section id="contact" className="scroll-mt-24 py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative isolate overflow-hidden rounded-xl border border-border bg-card px-6 py-10 text-center md:px-12 md:py-14">
          <div aria-hidden="true" className="cta-dot-pattern absolute inset-0 opacity-30" />
          <div aria-hidden="true" className="absolute -left-20 -top-32 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Konsultasi gratis</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Punya ide tapi belum tahu mulai dari mana?</h2>
            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-7 text-muted-foreground">
              Ceritakan kebutuhan usaha Anda. Kami bantu carikan solusi yang paling pas.
            </p>

            <ol className="mx-auto mt-8 grid max-w-4xl gap-4 text-left md:grid-cols-3 md:gap-6">
              {steps.map(({ label, icon: Icon }, index) => (
                <li key={label} className="flex items-center gap-4 rounded-lg border border-border/70 bg-background/40 p-4 md:flex-col md:border-0 md:bg-transparent md:p-2 md:text-center">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-accent-foreground">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="text-sm leading-6 text-muted-foreground">
                    <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-wider text-accent-foreground">
                      Langkah {index + 1}
                    </span>
                    {label}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={getWhatsAppUrl("Halo Lala, saya ingin bercerita tentang kebutuhan proyek saya.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#6D28D9] active:translate-y-0"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Chat lewat WhatsApp
              </a>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent-foreground hover:text-accent-foreground active:translate-y-0"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Kirim email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
