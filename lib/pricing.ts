export const promoPricing = {
  remainingSlots: 5,
  totalSlots: 5,
  banner: "Promo peluncuran : 5 klien pertama dapat diskon 50%",
}

export const pricingPackages = [
  {
    name: "Landing Page",
    description: "Untuk usaha yang butuh satu halaman profesional.",
    regularPrice: "Rp1.500.000",
    promoPrice: "Rp750.000",
    features: [
      "1 halaman responsif",
      "Desain custom sesuai brand",
      "Tombol WhatsApp dan formulir kontak",
      "SEO dasar",
      "2 kali revisi",
    ],
    action: "Pilih paket ini",
  },
  {
    name: "Company Profile",
    description: "Untuk bisnis yang ingin tampil kredibel dengan beberapa halaman.",
    regularPrice: "Rp3.500.000",
    promoPrice: "Rp1.750.000",
    features: [
      "Hingga 6 halaman",
      "Desain custom dan animasi halus",
      "Galeri proyek atau produk",
      "SEO dan performa dioptimalkan",
      "Panel admin sederhana",
      "3 kali revisi",
    ],
    action: "Pilih paket ini",
    featured: true,
  },
  {
    name: "Sistem Custom",
    description: "Untuk kebutuhan khusus seperti dasbor, absensi, pemesanan, atau integrasi AI.",
    regularPrice: "Rp7.500.000",
    promoPrice: "Rp3.750.000",
    features: [
      "Analisis kebutuhan",
      "Database dan login multi-peran",
      "Integrasi pembayaran atau AI bila perlu",
      "Pelatihan penggunaan",
      "Dukungan setelah rilis",
    ],
    action: "Diskusi dulu",
  },
] as const
