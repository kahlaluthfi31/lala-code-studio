export type PricingPackage = {
  name: "Basic" | "Standard" | "Custom"
  regularPrice?: string
  promoPrice?: string
  features: string[]
  featured?: boolean
}

export type PricingService = {
  id: string
  label: string
  description: string
  packages: PricingPackage[]
}

const customPackage: PricingPackage = {
  name: "Custom",
  features: [
    "Untuk kebutuhan di luar Standard, misalnya dua bahasa, ongkir otomatis atau halaman tambahan",
    "Pesan formulir masuk ke email dan balasan otomatis dan formulir pengunjungpertanyaan masuk ke spreadsheet",
    "Formulir yang mengirim email dilindungi Cloudflare Turnstile dengan verifikasi di server, kolom jebakan, dan batas kiriman",
  ],
}

const landingPageCustomPackage: PricingPackage = {
  name: "Custom",
  features: [
    "Semua isi paket Standard, ditambah fitur sesuai ide dan kebutuhan Anda, contohnya:",
    "Slider promo atau event di bagian atas website",
    "Halaman admin untuk mengubah teks dan foto sendiri",
    "Pesan formulir masuk ke email dengan balasan otomatis",
    "Data formulir tersimpan otomatis di spreadsheet",
    "Perlindungan dari bot dan spam",
    "Dua bahasa atau halaman tambahan",
  ],
}

export const pricingServices: PricingService[] = [
  {
    id: "landing-page",
    label: "Landing Page",
    description: "Satu halaman untuk promosi.",
    packages: [
      {
        name: "Basic",
        regularPrice: "Rp1.500.000",
        promoPrice: "Rp1.050.000",
        features: [
          "Website 1 halaman berisi bagian pembuka, tentang usaha, layanan dan kontak",
          "Tanya jawab (FAQs) maksimal 5 pertanyaan",
          "Desain disesuaikan dengan jenis dan warna usaha Anda",
          "Tampil rapi di HP dan laptop/desktop (responsive)",
          "Tombol WhatsApp dan formulir pesan",
          "Pengaturan dasar agar bisa ditemukan di Google",
          "Revisi 2 kali",
          "Gratis konsultasi",
          "Melihat hasilnya sebelum dipublikasikan",
        ],
      },
      {
        name: "Standard",
        regularPrice: "Rp2.200.000",
        promoPrice: "Rp1.540.000",
        featured: true,
        features: [
          "Semua yang ada di paket Basic dengan halaman yang lebih panjang",
          "Foto galeri, ulasan pelanggan, daftar harga",
          "Desain khusus dengan gerakan halus",
          "Peta lokasi Google Maps",
          "Website didaftarkan ke Google",
          "1 email dengan nama usaha Anda",
          "Revisi hingga 3 kali",
        ],
      },
      landingPageCustomPackage,
    ],
  },
  {
    id: "company-profile",
    label: "Company Profile",
    description: "Website profil usaha atau perusahaan.",
    packages: [
      {
        name: "Basic",
        regularPrice: "Rp2.500.000",
        promoPrice: "Rp1.750.000",
        features: [
          "Maksimal 3 halaman: Beranda, Tentang, Layanan/Kontak",
          "Tampilan sesuai warna usahamu",
          "Formulir pesan",
          "Pengaturan dasar agar bisa ditemukan di Google",
          "Bisa revisi 2 kali",
          "Selesai 1-2 minggu",
        ],
      },
      {
        name: "Standard",
        regularPrice: "Rp3.500.000",
        promoPrice: "Rp2.450.000",
        featured: true,
        features: [
          "Maksimal 6 halaman, termasuk galeri, ulasan, dan artikel",
          "Desain khusus dengan gerakan halus",
          "Bisa ubah tulisan, foto, dan artikel sendiri",
          "Website didaftarkan ke Google dan dioptimalkan",
          "1 email dengan nama usahamu",
          "Bisa revisi 3 kali",
          "Selesai 2-3 minggu",
        ],
      },
      customPackage,
    ],
  },
  {
    id: "toko-online",
    label: "Toko Online",
    description: "Website untuk menjual produk secara online.",
    packages: [
      {
        name: "Basic",
        regularPrice: "Mulai Rp4.000.000",
        promoPrice: "Mulai Rp2.800.000",
        features: [
          "Kami masukkan maksimal 20 produk awal",
          "Produk dikelompokkan per kategori, ada keranjang belanja",
          "Pesanan dikirim ke WhatsApp",
          "Bisa tambah dan ubah produk sendiri",
          "Bisa revisi 2 kali",
          "Selesai 2-3 minggu",
        ],
      },
      {
        name: "Standard",
        regularPrice: "Mulai Rp7.500.000",
        promoPrice: "Mulai Rp5.250.000",
        featured: true,
        features: [
          "Semua isi Basic, maksimal 50 produk awal",
          "Pencarian dan saringan produk",
          "Pembeli bayar langsung di website (QRIS atau transfer bank)",
          "Kelola stok dan pesanan",
          "Pemberitahuan pesanan lewat email",
          "Bisa revisi 3 kali",
          "Selesai 3-5 minggu",
        ],
      },
      customPackage,
    ],
  },
  {
    id: "travel-tour",
    label: "Travel & Tour",
    description: "Website untuk paket wisata dan pemesanan perjalanan.",
    packages: [
      {
        name: "Basic",
        regularPrice: "Mulai Rp4.500.000",
        promoPrice: "Mulai Rp3.150.000",
        features: [
          "Maksimal 10 paket wisata awal",
          "Jadwal perjalanan, harga, galeri, ulasan pelanggan",
          "Pemesanan dikirim ke WhatsApp",
          "Bisa tambah dan ubah paket wisata sendiri",
          "Bisa revisi 2 kali",
          "Selesai 2-3 minggu",
        ],
      },
      {
        name: "Standard",
        regularPrice: "Mulai Rp7.500.000",
        promoPrice: "Mulai Rp5.250.000",
        featured: true,
        features: [
          "Semua isi Basic, maksimal 25 paket wisata awal",
          "Artikel tempat wisata",
          "Tamu pilih tanggal dan jumlah peserta, lalu bayar di website",
          "Kelola kuota dan pesanan",
          "Bisa revisi 3 kali",
          "Selesai 4-6 minggu",
        ],
      },
      customPackage,
    ],
  },
]
