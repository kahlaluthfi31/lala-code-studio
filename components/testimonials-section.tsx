export default function TestimonialsSection() {
  const strengths = [
    {
      id: "ABOUT_01",
      title: "Problem-First",
      quote: "Setiap keputusan teknis dimulai dari kebutuhan pengguna dan tujuan bisnis, bukan sekadar tren teknologi.",
      label: "PENDEKATAN",
    },
    {
      id: "ABOUT_02",
      title: "Clean Execution",
      quote: "Kode, antarmuka, dan alur kerja disusun agar mudah dipahami, dipelihara, dan dikembangkan.",
      label: "IMPLEMENTASI",
    },
    {
      id: "ABOUT_03",
      title: "Ready to Grow",
      quote: "Solusi dibangun untuk operasional sekarang sekaligus perubahan kebutuhan di masa depan.",
      label: "DAMPAK",
    },
  ]

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between mb-16">
          <div>
            <span className="text-xs font-mono text-muted-foreground tracking-wider">◆ ABOUT</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 max-w-md leading-tight">
              Teknologi yang bekerja, tidak sekadar beroperasi.
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs hidden md:block">
            Dipimpin oleh Kahla Luthfiyah Halim sebagai Full-Stack Developer &amp; AI Engineer.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {strengths.map((item) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-muted-foreground">{item.label}</span>
                <span className="text-xs font-mono text-primary">{item.id}</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
