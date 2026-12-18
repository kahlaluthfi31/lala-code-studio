import { getWhatsAppUrl } from "@/lib/contact"

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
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
            <p className="text-xs text-muted-foreground">Tersedia untuk 5 proyek pertama dengan diskon 50%</p>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute left-3 top-3 z-10 rounded-full bg-secondary px-3 py-1.5 font-mono text-[10px] text-accent-foreground">Next.js · TypeScript</div>
            <div className="absolute bottom-12 right-3 z-10 rounded-full bg-secondary px-3 py-1.5 font-mono text-[10px] text-accent-foreground">Siap rilis</div>
            <div className="rounded-2xl border border-border bg-card p-2 shadow-[0_24px_80px_rgba(124,58,237,0.08)]">
              <div className="relative flex h-11 items-center border-b border-border px-3">
                <div className="flex gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#4B4565]" />
                  <span className="h-2 w-2 rounded-full bg-[#625C78]" />
                  <span className="h-2 w-2 rounded-full bg-[#4B4565]" />
                </div>
                <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[10px] text-muted-foreground">app/api/orders/route.ts</span>
              </div>
              <div className="overflow-x-auto bg-background px-4 py-5">
                <pre className="min-w-[470px] font-mono text-[12px] leading-[1.7] sm:text-[13px]"><code>
                  <span className="text-[#6B6485]">{"// app/api/orders/route.ts"}</span>{"\n"}
                  <span className="text-[#A78BFA]">import</span>{" "}<span className="text-[#F5F3FF]">{"{ NextResponse }"}</span>{" "}<span className="text-[#A78BFA]">from</span>{" "}<span className="text-[#C4B5FD]">&quot;next/server&quot;</span>{";\n"}
                  <span className="text-[#A78BFA]">import</span>{" "}<span className="text-[#F5F3FF]">{"{ db }"}</span>{" "}<span className="text-[#A78BFA]">from</span>{" "}<span className="text-[#C4B5FD]">&quot;@/lib/db&quot;</span>{";\n"}
                  <span className="text-[#A78BFA]">import</span>{" "}<span className="text-[#F5F3FF]">{"{ orderSchema }"}</span>{" "}<span className="text-[#A78BFA]">from</span>{" "}<span className="text-[#C4B5FD]">&quot;@/lib/validation&quot;</span>{";\n"}
                  {"\n"}
                  <span className="text-[#A78BFA]">export async function</span>{" "}<span className="text-[#F5F3FF]">POST</span><span className="text-[#F5F3FF]">{"(req: Request)"}</span>{" {"}{"\n"}
                  {"  "}<span className="text-[#A78BFA]">const</span>{" "}<span className="text-[#F5F3FF]">body</span>{" "}<span className="text-[#F5F3FF]">=</span>{" "}<span className="text-[#F5F3FF]">orderSchema.parse</span><span className="text-[#F5F3FF]">{"("}</span><span className="text-[#A78BFA]">await</span>{" "}<span className="text-[#F5F3FF]">req.json</span><span className="text-[#F5F3FF]">{"())"}</span>{";\n"}
                  {"  "}<span className="text-[#A78BFA]">const</span>{" "}<span className="text-[#F5F3FF]">order</span>{" "}<span className="text-[#F5F3FF]">=</span>{" "}<span className="text-[#A78BFA]">await</span>{" "}<span className="text-[#F5F3FF]">db.order.create</span><span className="text-[#F5F3FF]">{"({ data: body });"}</span>{"\n"}
                  {"\n"}
                  {"  "}<span className="text-[#A78BFA]">return</span>{" "}<span className="text-[#F5F3FF]">NextResponse.json</span><span className="text-[#F5F3FF]">{"("}</span>{"\n"}
                  {"    "}<span className="text-[#F5F3FF]">{"{ ok: true, id: order.id }"}</span>{", "}<span className="text-[#F5F3FF]">{"{ status:"}</span>{" "}<span className="text-[#E9D5FF]">201</span>{" "}<span className="text-[#F5F3FF]">{"}"}</span>{"\n"}
                  {"  "}<span className="text-[#F5F3FF]">{");"}</span>{"\n"}
                  <span className="text-[#F5F3FF]">{"}"}</span>
                </code></pre>
              </div>
              <div className="border-t border-border px-3 py-2 font-mono text-[10px] text-muted-foreground">TypeScript · Next.js 15 · UTF-8</div>
              <div className="border-t border-border px-3 py-2 font-mono text-[11px] text-[#C4B5FD]">✓ Compiled successfully in 1.8s</div>
            </div>
            <div className="mx-auto h-3 w-[72%] border-x border-border bg-card" />
            <div className="mx-auto h-1.5 w-[46%] rounded-t-full border border-border" />
          </div>
        </div>
      </div>
    </section>
  )
}
