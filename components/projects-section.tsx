"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

const locations = ["Escazu", "Santa Ana", "Escazu", "Manuel Antonio", "San Jose", "Guanacaste"]
const sizes = ["large", "medium", "medium", "tall", "medium", "medium"] as const
const images = [
  "/images/project-kitchen.jpg",
  "/images/project-closet.jpg",
  "/images/project-bathroom.jpg",
  "/images/project-deck.jpg",
  "/images/project-furniture.jpg",
  "/images/project-renovation.jpg",
]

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
  size: "large" | "medium" | "tall"
  index: number
  isVisible: boolean
}) {
  const getGridClasses = () => {
    if (size === "large") return "md:col-span-2 md:row-span-2"
    if (size === "tall") return "md:row-span-2"
    return ""
  }

  const getAspectClasses = () => {
    if (size === "large") return "aspect-[4/3] md:aspect-square"
    if (size === "tall") return "aspect-[4/3] md:aspect-[3/5]"
    return "aspect-[4/3]"
  }

  return (
    <div
      className={`group relative overflow-hidden cursor-pointer ${getGridClasses()} transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${200 + index * 80}ms` }}
    >
      <div className={`relative ${getAspectClasses()} w-full`}>
        <Image
          src={image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/30 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-500" />

        {/* Category pill - top left */}
        <div className="absolute top-5 left-5 flex items-center gap-2">
          <span className="px-3 py-1.5 bg-background text-foreground text-[11px] font-medium tracking-widest uppercase">
            {item.category}
          </span>
        </div>

        {/* Arrow - top right */}
        <div className="absolute top-5 right-5 w-11 h-11 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0">
          <ArrowUpRight className="w-5 h-5 text-accent-foreground" />
        </div>

        {/* Content - bottom */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-primary-foreground/60 text-xs uppercase tracking-[0.2em] mb-2">
              {location}
            </p>
            <h3 className="text-xl md:text-2xl font-light text-primary-foreground tracking-tight mb-2">
              {item.title}
            </h3>
            <p className="text-primary-foreground/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 max-w-xs">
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
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.05 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-32 md:py-40 bg-secondary/40 relative overflow-hidden"
    >
      {/* Decorative accent line */}
      <div className="absolute left-0 top-1/4 w-24 h-px bg-linear-to-r from-accent/60 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-accent" />
                <p className={`text-accent uppercase tracking-[0.4em] text-xs font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {t.projects.eyebrow}
                </p>
              </div>
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.projects.title1} <br className="hidden md:block" />
                <span className="italic">{t.projects.title2}</span>
              </h2>
            </div>
            <div className={`flex flex-col gap-4 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                {t.projects.subtitle}
              </p>
            </div>
          </div>

          {/* Organic Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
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

          {/* View All CTA */}
          <div className={`mt-16 flex justify-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Button
              asChild
              variant="outline"
              className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-10 py-6 rounded-none text-[13px] font-medium tracking-[0.15em] uppercase group transition-all duration-300"
            >
              <Link href="#contact">
                {t.projects.discussProject}
                <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
