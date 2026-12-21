"use client"

import Image from "next/image"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { getWhatsAppUrl } from "@/lib/contact"
import { projects } from "@/lib/projects"

const portfolioSlots = Array.from({ length: 4 })

export default function ProjectsSection() {
  const featuredProject = projects[0]

  return (
    <section id="projects" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-foreground">Karya</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
            Proyek yang sudah kami kembangkan
          </h2>
        </div>

        <Carousel
          className="mx-12"
          opts={{ align: "start", containScroll: "trimSnaps", watchDrag: false }}
          aria-label="Galeri proyek"
        >
          <CarouselContent>
            {portfolioSlots.map((_, index) => (
              <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3">
                {index === 0 && featuredProject?.image ? (
                  <a
                    href={featuredProject.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Lihat pratinjau website proyek"
                    className="group relative block aspect-[3/4] overflow-hidden rounded-xl border border-border bg-card"
                  >
                    <Image
                      src={featuredProject.image}
                      alt="Tangkapan layar website proyek"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </a>
                ) : (
                  <a
                    href={getWhatsAppUrl("Halo, saya ingin website saya menjadi proyek berikutnya di portofolio Lala Code Studio.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex aspect-[3/4] items-center justify-center rounded-xl border border-dashed border-border bg-secondary/40 px-6 text-center transition-colors hover:border-accent-foreground hover:bg-secondary"
                  >
                    <span className="max-w-[12ch] font-serif text-2xl leading-tight text-muted-foreground transition-colors hover:text-accent-foreground md:text-3xl">
                      Selanjutnya adalah website mu
                    </span>
                  </a>
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious
            aria-label="Proyek sebelumnya"
            className="-left-12 size-10 rounded-full border-border bg-background"
          />
          <CarouselNext
            aria-label="Proyek berikutnya"
            className="-right-12 size-10 rounded-full border-border bg-background"
          />
        </Carousel>
      </div>
    </section>
  )
}
