export type Project = {
  title: string
  description: string
  tags: string[]
  link: string
  image?: string
}

export const projects: Project[] = [
  {
    title: "Origin Vanilla",
    description: "Landing page dan katalog ekspor komoditas vanili, supaya calon pembeli mengenal produk dalam satu halaman.",
    tags: ["Website", "Katalog"],
    link: "https://vanilla-bean.lalacodestudio.my.id",
    image: "/img/origin-vanilla.png",
  },
  {
    title: "Website SMKN 1 Ciamis",
    description: "Website sekolah dengan CMS yang bisa diperbarui sendiri oleh admin, lengkap dengan virtual tour 360°.",
    tags: ["CMS", "Virtual Tour"],
    link: "",
  },
  {
    title: "KAI Employee Management System",
    description: "Sistem kepegawaian untuk absensi, jadwal shift, dan penggajian dalam satu dasbor.",
    tags: ["Sistem", "HR"],
    link: "",
  },
  {
    title: "MeatMap",
    description: "Platform langganan e-book wisata dalam beberapa bahasa, dengan pembayaran online terintegrasi.",
    tags: ["Platform", "Pembayaran"],
    link: "",
  },
  {
    title: "RMC (Rental Motor Ciamis)",
    description: "Sistem manajemen rental kendaraan dengan peran berbeda untuk admin, staf, dan pelanggan.",
    tags: ["Sistem", "Rental"],
    link: "",
  },
]
