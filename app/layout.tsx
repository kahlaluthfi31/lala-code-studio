import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, Playfair_Display, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" })

export const metadata: Metadata = {
  title: "Lala Code Studio - Jasa Pembuatan Website",
  description: "Jasa pembuatan website, aplikasi web, dan sistem bisnis custom oleh Lala Code Studio. Dikerjakan dengan kode asli, cepat, rapi, dan siap dipakai. 5 klien pertama diskon 50%.",
  keywords: [
    "Lala Code Studio",
    "jasa website",
    "full-stack developer",
    "pengembangan aplikasi web",
    "sistem bisnis",
    "AI engineer",
  ],
  openGraph: {
    title: "Lala Code Studio - Jasa Pembuatan Website",
    description: "Jasa pembuatan website, aplikasi web, dan sistem bisnis custom oleh Lala Code Studio. Dikerjakan dengan kode asli, cepat, rapi, dan siap dipakai. 5 klien pertama diskon 50%.",
    url: "https://lalacodestudio.my.id",
    siteName: "Lala Code Studio",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://lalacodestudio.my.id/og.svg",
        width: 1200,
        height: 630,
        alt: "Lala Code Studio",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`${dmSans.variable} ${playfair.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
