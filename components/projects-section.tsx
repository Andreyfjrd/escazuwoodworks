"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const locations = ["Escazu", "Santa Ana", "Escazu", "Manuel Antonio", "San Jose", "Guanacaste"]
const images = [
  "/images/project-kitchen.jpg",
  "/images/project-closet.jpg",
  "/images/project-bathroom.jpg",
  "/images/project-deck.jpg",
  "/images/project-furniture.jpg",
  "/images/project-renovation.jpg",
]

type ProjectSize = "hero" | "portrait" | "standard"
const sizes: ProjectSize[] = ["hero", "portrait", "standard", "portrait", "standard", "standard"]

function ProjectCard({
  item,
  location,
  image,
  size,
  index,
  isVisible,
}: {
  item: { title: string; category: string; description: string }
  location: string
  image: string
  size: ProjectSize
  index: number
  isVisible: boolean
}) {
  const gridClass =
    size === "hero"     ? "md:col-span-2 md:row-span-2" :
    size === "portrait" ? "md:row-span-2" :
    ""

  const aspectClass =
    size === "hero"     ? "aspect-[4/3] md:aspect-auto md:h-full" :
    size === "portrait" ? "aspect-[3/4] md:aspect-auto md:h-full" :
    "aspect-[4/3]"

  return (
    <div
      className={`group relative img-zoom-container cursor-pointer ${gridClass} transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${150 + index * 80}ms` }}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`} style={size !== "standard" ? { minHeight: size === "hero" ? "400px" : "300px" } : {}}>
        <Image
          src={image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-800"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Category — top left */}
        <div className="absolute top-5 left-5 z-10">
          <span className="eyebrow text-[#DCC9A6]/90 bg-black/30 backdrop-blur-sm px-3 py-1.5">
            {item.category}
          </span>
        </div>

        {/* Arrow — top right, visible on hover */}
        <div className="absolute top-5 right-5 z-10 w-10 h-10 bg-[#8B5E34] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0">
          <ArrowUpRight className="w-4 h-4 text-[#F7F5F2]" />
        </div>

        {/* Content — bottom */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 z-10">
          <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
            <p className="eyebrow text-[#DCC9A6]/60 mb-2">{location}</p>
            <h3 className="font-serif font-light text-[#F7F5F2] text-xl md:text-2xl tracking-tight">
              {item.title}
            </h3>
            <p className="font-sans text-[#F7F5F2]/60 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-75 max-w-xs leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="py-32 md:py-44 bg-secondary/40 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">

        {/* ─── Header ─── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 md:mb-20">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className={`h-px bg-accent transition-all duration-700 ${isVisible ? "w-10" : "w-0"}`} />
              <span className={`eyebrow text-accent transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
                {t.projects.eyebrow}
              </span>
            </div>
            <h2
              className={`font-serif font-light text-foreground leading-[0.92] tracking-tight transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontSize: "clamp(2.8rem, 5vw, 5rem)" }}
            >
              {t.projects.title1}
              <br />
              <span className="italic">{t.projects.title2}</span>
            </h2>
          </div>
          <p
            className={`font-sans text-muted-foreground text-lg leading-relaxed max-w-sm transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            {t.projects.subtitle}
          </p>
        </div>

        {/* ─── Gallery Grid ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 md:grid-rows-[auto]">
          {t.projects.items.map((item, index) => (
            <ProjectCard
              key={index}
              item={item}
              location={locations[index]}
              image={images[index]}
              size={sizes[index]}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* ─── CTA ─── */}
        <div className={`mt-16 flex justify-center transition-all duration-700 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-4 border border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-10 py-5 font-sans text-[11px] font-medium tracking-[0.3em] uppercase transition-all duration-400"
          >
            {t.projects.discussProject}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  )
}
