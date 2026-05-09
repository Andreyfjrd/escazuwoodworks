"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-32 md:py-44 bg-background overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">

        {/* ─── Header ─── */}
        <div className="grid lg:grid-cols-12 gap-12 mb-20 md:mb-28">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`h-px bg-accent transition-all duration-700 ${isVisible ? "w-10" : "w-0"}`}
              />
              <span className={`eyebrow text-accent transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
                {t.services.eyebrow}
              </span>
            </div>
            <h2
              className={`font-serif font-light text-foreground leading-[0.92] tracking-tight transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontSize: "clamp(2.8rem, 5vw, 5rem)" }}
            >
              {t.services.title1}
              <br />
              <span className="italic">{t.services.title2}</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className={`font-sans text-muted-foreground leading-relaxed text-lg transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              {t.services.subtitle}
            </p>
          </div>
        </div>

        {/* ─── Services Editorial List ─── */}
        <div className="border-t border-border/60">
          {t.services.items.map((service, index) => (
            <Link
              href="#contact"
              key={index}
              className={`group flex items-start md:items-center justify-between gap-6 md:gap-12 py-8 md:py-10 border-b border-border/60 hover:border-accent/40 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${200 + index * 80}ms` }}
            >
              {/* Number */}
              <span className="eyebrow text-accent/50 group-hover:text-accent transition-colors duration-300 flex-shrink-0 hidden sm:block w-8">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Title + Description */}
              <div className="flex-1 grid md:grid-cols-2 gap-3 md:gap-8">
                <h3
                  className="font-serif font-light text-foreground group-hover:text-accent transition-colors duration-400"
                  style={{ fontSize: "clamp(1.4rem, 2.2vw, 2rem)" }}
                >
                  {service.title}
                </h3>
                <p className="font-sans text-muted-foreground text-[15px] leading-relaxed hidden md:block self-center">
                  {service.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 w-11 h-11 border border-border/60 group-hover:border-accent group-hover:bg-accent flex items-center justify-center transition-all duration-300">
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
            </Link>
          ))}
        </div>

        {/* ─── Bottom accent ─── */}
        <div className={`mt-16 flex items-center gap-5 transition-all duration-700 delay-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="w-10 h-px bg-accent/40" />
          <span className="eyebrow text-muted-foreground">
            {t.services.learnMore} — <Link href="#contact" className="text-accent hover:underline underline-offset-4">info@escazuwoodworks.com</Link>
          </span>
        </div>

      </div>
    </section>
  )
}
