import { EMAIL_ADDRESS, getWhatsAppUrl } from "@/lib/contact"

export default function CTASection() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-xl border border-border bg-card px-6 py-16 text-center md:px-12 md:py-20">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Punya ide tapi belum tahu mulai dari mana?</h2>
            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-7 text-muted-foreground">
              Ceritakan kebutuhan dan masalah bisnis Anda. Kami akan memberikan solusi terbaik untuk bisnis Anda.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={getWhatsAppUrl("Halo Lala, saya ingin bercerita tentang kebutuhan proyek saya.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#6D28D9]"
              >
                Chat lewat WhatsApp
              </a>
              <a href={`mailto:${EMAIL_ADDRESS}`} className="inline-flex justify-center rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent-foreground hover:text-accent-foreground">
                Kirim email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
