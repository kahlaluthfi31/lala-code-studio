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
    "Untuk kebutuhan di luar Standard, misalnya dua bahasa, ongkir otomatis, atau halaman tambahan",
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
          "1 halaman: pembuka, tentang usaha, layanan, kontak",
          "Tampilan sesuai warna usahamu",
          "Tombol WhatsApp dan formulir pesan",
          "Pengaturan dasar agar bisa ditemukan di Google",
          "Bisa revisi 2 kali",
          "Selesai 3-5 hari",
        ],
      },
      {
        name: "Standard",
        regularPrice: "Rp2.200.000",
        promoPrice: "Rp1.540.000",
        featured: true,
        features: [
          "Semua isi Basic, halaman lebih panjang",
          "Foto galeri, ulasan pelanggan, tanya jawab, daftar harga",
          "Desain khusus dengan gerakan halus",
          "Peta lokasi Google Maps",
          "Website didaftarkan ke Google",
          "1 email dengan nama usahamu",
          "Bisa revisi 3 kali",
          "Selesai 5-7 hari",
        ],
      },
      customPackage,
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
