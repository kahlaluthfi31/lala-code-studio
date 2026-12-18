BRD Lala Code Studio v2: Redesign Minimalis & Elegan

Pemilik: Kahla Luthfiyah Halim, Full-Stack Developer & AI Engineer Domain: https://lalacodestudio.my.id

> Instruksi untuk AI Agent: Dokumen ini adalah revisi dari BRD sebelumnya. Website sudah berjalan dalam dark mode ungu. Pertahankan struktur layout, grid, dan tipografi serif editorial yang sudah ada. Yang diubah: (1) kualitas visual agar terasa dirancang manusia, bukan hasil generator AI, (2) seluruh copywriting, (3) visual hero sisi kanan, (4) penambahan section Pricing. Seluruh teks final ada di dokumen ini. Gunakan persis, jangan menulis ulang dengan gaya sendiri.

1. Gambaran Proyek

- Brand: Lala Code Studio
- Tagline SEO: Lala Code Studio - Jasa Pembuatan Website
- Tujuan: Portofolio dan company profile yang membuat pengunjung yakin, lalu menghubungi atau memesan.
- Target audiens: Pemilik usaha, UMKM, startup, dan perusahaan yang butuh website, aplikasi web, otomasi sistem, atau integrasi AI.
- Satu kesan yang harus tertinggal: “Dikerjakan serius, dengan kode asli, oleh orang yang bisa saya ajak bicara langsung.”
- Stack: Next.js (App Router), TypeScript, Tailwind CSS, npm (package-lock.json).

2. Arah Desain: Minimalis, Elegan, Tidak Terkesan AI

Dari tampilan saat ini, hal yang membuatnya terasa “buatan AI” dan harus dibenahi:

- Banyak kartu dengan mini-ilustrasi abstrak yang tidak bermakna (section Process dan Services).
- Terlalu banyak kotak kecil dengan ikon dan label berbaris, tanpa hierarki yang jelas.
- Widget dekoratif tanpa fungsi (kotak huruf “R E A D”, ikon gembok).
- Jarak antar section dan padding tidak konsisten, heading tertimpa elemen lain.
- Label mono dan badge terlalu sering muncul sehingga kehilangan makna.
- Copy generik: “Solusi digital untuk kebutuhan bisnis yang nyata”, “Karya yang dirancang untuk dipakai”.

Prinsip yang wajib diterapkan

1. Ruang kosong adalah desain. Padding section minimal py-24 di desktop dan py-16 di mobile. Lebar teks paragraf maksimal 60 karakter per baris. Jangan memadatkan konten.
2. Satu fokus per layar. Setiap section punya satu pesan utama, satu heading besar, satu aksi. Hapus elemen yang hanya mengisi ruang.
3. Hierarki tipografi tegas. Heading serif (Playfair Display) besar dan ringan, body sans (DM Sans) 16-18px dengan line-height 1.7, label mono (JetBrains Mono/DM Mono) hanya untuk metadata kecil (nomor, kategori) dengan huruf kapital dan tracking lebar. Maksimal 3 ukuran heading di seluruh situs.
4. Ungu dipakai hemat. Ungu hanya untuk tombol utama, link aktif, nomor section, dan satu aksen per section. Selebihnya netral gelap. Hapus glow berlebihan, gradient ungu besar, dan bayangan neon.
5. Garis tipis, bukan kotak tebal. Pemisah memakai border 1px #2C2442. Kurangi card berbayang. Daftar (layanan, proses) lebih baik berupa baris editorial bernomor daripada grid kartu.
6. Konten nyata, bukan placeholder. Gunakan screenshot asli proyek pada section Projects. Hilangkan mockup abstrak.
7. Animasi halus dan bermakna. Fade-up 300-500ms saat scroll, hover tombol dan kartu berupa perubahan warna atau garis, tidak ada animasi berlebihan. Hormati prefers-reduced-motion.
8. Konsistensi spasi. Pakai skala 4/8px. Radius seragam: rounded-xl untuk card, rounded-full untuk tombol dan chip.
9. Aksesibilitas. Kontras teks minimal WCAG AA, fokus keyboard terlihat, alt text di semua gambar.

Palet warna (tetap dark mode, tidak berubah)

- Background utama: #0D0B14
- Surface / card: #161224, border #2C2442
- Primary / CTA: #7C3AED, hover #6D28D9
- Aksen lembut (badge, tag): #A78BFA, tint #231A38
- Teks utama: #F5F3FF
- Teks sekunder: #A8A2B8
- Perbarui token di app/globals.css dan tailwind.config, jangan hardcode warna di komponen.

3. Navbar

- Kiri: logo Lala Code Studio.
- Tengah: Layanan · Karya · Proses · Harga · Tentang
- Kanan: tombol Mulai Proyek (scroll ke CTA akhir atau buka WhatsApp).
- Sticky dengan background #0D0B14 semi-transparan dan backdrop-blur, border bawah 1px.
- Bug yang harus dicek: pada tampilan sekarang navbar menimpa heading section “Tentang”. Pastikan navbar punya z-index yang benar, setiap section memakai scroll-mt-24, dan tidak ada elemen duplikat navbar di tengah halaman.

4. Hero Section

Sisi kiri (teks)

- Label kecil (mono): JASA PEMBUATAN WEBSITE
- Headline (serif, besar): Website yang bekerja untuk bisnis Anda.
- Subheadline: Tampil meyakinkan di mata calon pelanggan, mudah ditemukan di Google, dan siap menerima pesanan kapan pun. Dibangun dengan kode asli, bukan template.
- Tombol utama: Mulai Proyek
- Tombol sekunder (teks dengan garis bawah): Lihat Karya
- Di bawah tombol, satu baris kecil berwarna muted: Tersedia untuk 5 proyek pertama dengan diskon 50%

Sisi kanan: monitor berisi kode (rapikan total)

Ganti visual lama dengan monitor minimalis bergaya line-art, bukan jendela terminal kecil yang melayang.

Bentuk dan komposisi

- Monitor dengan bezel tipis (border 1px #2C2442, radius 16px), latar layar #0D0B14, dan kaki penyangga tipis di bawah. Boleh bayangan ungu sangat halus di belakang (blur besar, opacity di bawah 15%).
- Header jendela editor: tiga titik dengan warna sama-sama redup (abu-ungu, bukan merah/kuning/hijau), nama file di tengah: app/api/orders/route.ts.
- Nomor baris di kiri dengan warna #4B4565.
- Ukuran font kode 13-14px, line-height 1.7, font mono. Maksimal 12 baris supaya terbaca dan tidak sesak.
- Bagian bawah layar berupa status bar tipis: TypeScript · Next.js 15 · UTF-8.
- Lebar visual maksimal 560px di desktop. Di mobile tampil di bawah teks dengan ukuran font 12px dan boleh scroll horizontal di dalam frame.

Warna sintaks (muted, selaras tema)

- Keyword (import, export, const, await): #A78BFA
- String: #C4B5FD
- Fungsi dan nama: #F5F3FF
- Komentar: #6B6485
- Angka dan literal: #E9D5FF

Isi kode (gunakan ini)

// app/api/orders/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orderSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const body = orderSchema.parse(await req.json());
  const order = await db.order.create({ data: body });

  return NextResponse.json(
    { ok: true, id: order.id },
    { status: 201 }
  );
}

Detail tambahan

- Di bawah kode, satu baris status berwarna aksen: ✓ Compiled successfully in 1.8s (teks hijau-ungu lembut, bukan hijau menyala).
- Animasi: kode muncul baris demi baris (efek mengetik cepat, total di bawah 2 detik, hanya sekali saat halaman dimuat), kursor berkedip di akhir. Matikan animasi jika prefers-reduced-motion.
- Chip (maksimal 2): Next.js · TypeScript di kiri atas monitor, Siap rilis di kanan bawah. Chip kecil, berbentuk pil dengan background #231A38 dan teks #A78BFA, tidak boleh menutupi kode.
- Dilarang: ilustrasi keyboard, bubble chat, ikon 3D, dan efek glow tebal.

5. Layanan

Bentuk: tiga baris editorial bernomor (bukan tiga kartu bermockup). Kiri nomor dan judul, kanan deskripsi, dipisahkan garis tipis. Hover: judul berubah ungu terang dan muncul panah.

- Label section: LAYANAN
- Heading: Apa yang bisa kami bangun untuk Anda
- Subteks: Dari halaman sederhana sampai sistem yang dipakai tim setiap hari.

| No | Judul | Deskripsi |
| 01 | Website & Aplikasi Web | Company profile, landing page, sampai aplikasi web lengkap. |
| 02 | Sistem Bisnis & Otomasi | Absensi, stok, pesanan, laporan. Pekerjaan berulang kami pindahkan ke sistem, supaya tim Anda fokus ke hal yang lebih penting. |
| 03 | Integrasi AI | Chatbot, ringkasan otomatis, pengolahan dokumen. AI dipasang di titik yang benar-benar menghemat waktu, bukan sekadar tempelan. |

Hapus dua kartu tambahan lama (“Rapi & Terukur” dan “Siap Digunakan” beserta widget R E A D).

6. Karya Pilihan (Projects)

- Label section: KARYA
- Heading: Proyek yang sudah dipakai nyata
- Subteks: Beberapa hasil kerja terbaru, dari website sekolah sampai sistem kepegawaian.

Bentuk: grid 2 kolom (card pertama bisa lebih lebar). Setiap card berisi screenshot asli (rasio 16:10, radius 12px), nama proyek (serif), satu kalimat, dan tag kategori. Hover: gambar zoom pelan 1.03x dan panah muncul. Jika screenshot belum tersedia, beri TODO yang jelas di kode, jangan isi dengan mockup abstrak.

1. Origin Vanilla (vanilla-bean.lalacodestudio.my.id)
   - Landing page dan katalog ekspor komoditas vanili, supaya calon pembeli mengenal produk dalam satu halaman.
   - Tag: Website · Katalog
2. Website SMKN 1 Ciamis
   - Website sekolah dengan CMS yang bisa diperbarui sendiri oleh admin, lengkap dengan virtual tour 360°.
   - Tag: CMS · Virtual Tour
3. KAI Employee Management System
   - Sistem kepegawaian untuk absensi, jadwal shift, dan penggajian dalam satu dasbor.
   - Tag: Sistem · HR
4. MeatMap
   - Platform langganan e-book wisata dalam beberapa bahasa, dengan pembayaran online terintegrasi.
   - Tag: Platform · Pembayaran
5. RMC (Rental Motor Ciamis)
   - Sistem manajemen rental kendaraan dengan peran berbeda untuk admin, staf, dan pelanggan.
   - Tag: Sistem · Rental

7. Proses Kerja

Bentuk: timeline horizontal tipis di desktop (garis dengan 4 titik) dan vertikal di mobile. Tanpa kartu mockup. Cukup nomor besar serif berwarna ungu redup, judul, dan dua baris deskripsi.

- Label: PROSES
- Heading: Dari obrolan sampai online
- Subteks: Empat langkah yang jelas, supaya Anda selalu tahu proyek sedang sampai di mana.

| No | Judul | Deskripsi |
| 01 | Diskusi | Kita bicarakan tujuan, target pengguna, dan batasan proyek Anda. |
| 02 | Rancang | Kami susun struktur halaman dan tampilan, lalu Anda setujui sebelum lanjut. |
| 03 | Bangun | Kode ditulis dan diintegrasikan. Anda bisa melihat progres sepanjang jalan. |
| 04 | Rilis & Rawat | Pengujian, peluncuran, dan pendampingan setelah website online. |

8. Tentang

Bentuk: dua kolom. Kiri heading dan paragraf, kanan tiga prinsip sebagai daftar bergaris (bukan tiga kartu). Boleh menambahkan foto profil Kahla (rasio persegi, radius 16px) bila tersedia.

- Label: TENTANG
- Heading: Dikerjakan langsung, tanpa perantara
- Paragraf: Lala Code Studio dijalankan oleh Kahla Luthfiyah Halim, full-stack developer dan AI engineer dari Ciamis. Anda berbicara langsung dengan orang yang menulis kodenya, jadi kebutuhan Anda tidak hilang di tengah jalan.

| Prinsip | Deskripsi |
| Bisnis dulu, kode kemudian | Kami mulai dari masalah Anda, bukan dari teknologi yang sedang tren. |
| Kode yang rapi | Mudah dirawat dan dikembangkan, bahkan oleh developer lain. |
| Siap berkembang | Dibangun supaya tetap lancar saat pengunjung dan fitur bertambah. |

9. Harga (Section Baru)

Acuan visual: section pricing pada template Typewriter (screenshot kedua), yaitu tiga kartu bersisian, kartu tengah ditonjolkan dengan border aksen dan badge di atasnya. Adaptasi ke dark mode ungu, bukan warna hijau/krem template.

- Label: HARGA
- Heading: Harga yang jelas, tanpa kejutan
- Subteks: Pilih paket yang paling dekat dengan kebutuhan Anda. Butuh yang lebih spesifik? Hubungi kami langsung.
- Banner promo peluncuran (pil di bawah subteks, background #231A38, teks #A78BFA): Promo peluncuran : 5 klien pertama dapat diskon 50%
- Penghitung slot: Sisa 5 dari 5 slot promo. Simpan angkanya di satu file konfigurasi (lib/pricing.ts) agar mudah diubah manual setiap ada klien baru.

> Catatan: angka harga dan fitur di bawah adalah usulan awal. Kahla akan menyesuaikan. Simpan semuanya di lib/pricing.ts supaya perubahan tidak perlu mengedit komponen.

Tiga paket

Paket 1: Landing Page

- Untuk usaha yang butuh satu halaman profesional.
- Harga normal Rp1.500.000 → Rp750.000
- Isi: 1 halaman responsif · Desain custom sesuai brand · Tombol WhatsApp dan formulir kontak · SEO dasar · 2 kali revisi
- Tombol: Pilih paket ini (outline)

Paket 2: Company Profile (kartu tengah, badge Paling dipilih)

- Untuk bisnis yang ingin tampil kredibel dengan beberapa halaman.
- Harga normal Rp3.500.000 → Rp1.750.000
- Isi: Hingga 6 halaman · Desain custom dan animasi halus · Galeri proyek atau produk · SEO dan performa dioptimalkan · Panel admin sederhana · 3 kali revisi
- Tombol: Pilih paket ini (solid ungu)

Paket 3: Sistem Custom

- Untuk kebutuhan khusus seperti dasbor, absensi, pemesanan, atau integrasi AI.
- Harga normal mulai Rp7.500.000 → mulai Rp3.750.000
- Isi: Analisis kebutuhan · Database dan login multi-peran · Integrasi pembayaran atau AI bila perlu · Pelatihan penggunaan · Dukungan setelah rilis
- Tombol: Diskusi dulu (outline)

Catatan di bawah kartu (kecil, muted): Harga di atas sudah termasuk diskon peluncuran. Domain dan hosting dihitung terpisah sesuai kebutuhan.

Setiap tombol paket membuka WhatsApp dengan pesan otomatis yang menyebut nama paket, misalnya: Halo Lala, saya tertarik dengan paket Company Profile.

10. CTA Akhir (Gunakan Persis)

- Heading: Punya ide tapi belum tahu mulai dari mana?
- Teks: Ceritakan kebutuhan dan masalah bisnis Anda. Kami akan memberikan solusi terbaik untuk bisnis Anda.
- Tombol 1 (solid ungu): Chat lewat WhatsApp
- Tombol 2 (outline): Kirim email
- Ganti 62XXXXXXXXXX dengan nomor WhatsApp asli. Simpan di satu konstanta agar dipakai di navbar, pricing, CTA, dan footer.
- Desain: hapus ikon-ikon kecil bertebaran di latar. Cukup panel lebar bersih dengan heading serif besar di tengah dan satu pendar ungu sangat halus di belakang.

11. Footer

- Kiri: logo, Jasa pembuatan website dan sistem · Ciamis, Jawa Barat, lalu status Menerima proyek baru.
- Kolom Menu: Layanan, Karya, Proses, Harga, Tentang.
- Kolom Kontak: Email, WhatsApp, Portofolio.
- Hapus kotak “Project Brief” dan teks “Built for clean, scalable digital products”.
- Baris bawah: © 2026 Lala Code Studio

12. SEO & Metadata (app/layout.tsx)

- Title: Lala Code Studio - Jasa Pembuatan Website
- Description: Jasa pembuatan website, aplikasi web, dan sistem bisnis custom oleh Lala Code Studio. Dikerjakan dengan kode asli, cepat, rapi, dan siap dipakai. 5 klien pertama diskon 50%.
- Open Graph: title dan description sama dengan di atas, locale: id_ID, url: https://lalacodestudio.my.id, tambahkan gambar OG 1200x630 bertema gelap ungu dengan nama brand.
- Bahasa dokumen lang="id", tambahkan sitemap.xml, robots.txt, dan favicon.

13. Aturan Copywriting

- Bahasa Indonesia yang natural dan hangat. Gunakan Anda untuk pengunjung dan kami untuk studio, kecuali CTA akhir yang memakai “kita” sesuai teks di atas.
- Kalimat pendek, kata kerja aktif, manfaat lebih dulu daripada fitur.
- Hindari klise: “solusi digital terdepan”, “inovatif”, “revolusioner”, “terintegrasi secara holistik”, dan istilah Inggris yang tidak perlu.
- Jangan mengarang klaim (angka klien, penghargaan, testimoni) yang tidak ada.

14. Kriteria Selesai (Quality Check)

- Tidak ada sisa teks template: Typewriter, Adam Ross, “Emails that write themselves”, atau teks Inggris lama.
- Semua teks sesuai dokumen ini.
- Heading tidak tertimpa navbar, tidak ada overflow horizontal di mobile.
- Responsif di lebar 360px, 768px, dan 1280px ke atas.
- Visual hero memakai monitor berkode sesuai spesifikasi, tanpa keyboard atau bubble chat.
- Section Harga muncul dengan tiga paket dan banner promo.
- Skor Lighthouse: Performance dan Accessibility di atas 90.
- npm run build lolos tanpa error dan tanpa warning TypeScript.
