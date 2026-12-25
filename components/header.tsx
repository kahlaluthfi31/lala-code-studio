"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getWhatsAppUrl } from "@/lib/contact"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuItems = [
    ["Layanan", "/#services"],
    ["Karya", "/projects"],
    ["Proses", "/#process"],
    ["Harga", "/#pricing"],
    ["Tentang", "/#about"],
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 font-serif text-lg tracking-tight">
          <Image
            src="/logo-lcs.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <span>Lala Code Studio</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
          {menuItems.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>

        <a
          href={getWhatsAppUrl("Halo Lala, saya tertarik untuk memulai proyek.")}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#6D28D9] md:inline-flex"
        >
          Mulai Proyek
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-border px-6 py-4 md:hidden" aria-label="Navigasi seluler">
          <div className="mx-auto flex max-w-7xl flex-col">
            {menuItems.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="border-b border-border/60 py-3 text-sm text-muted-foreground last:border-0"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <a
              href={getWhatsAppUrl("Halo Lala, saya tertarik untuk memulai proyek.")}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex justify-center rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
            >
              Mulai Proyek
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
