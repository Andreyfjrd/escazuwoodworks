"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  const numbers = ["01", "02", "03", "04", "05", "06"]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-32 md:py-40 bg-background relative overflow-hidden"
    >
      {/* Decorative accent */}
      <div className="absolute right-0 top-1/3 w-32 h-px bg-linear-to-l from-accent/40 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-accent" />
                <p className={`text-accent uppercase tracking-[0.4em] text-xs font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {t.services.eyebrow}
                </p>
              </div>
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.services.title1} <br className="hidden md:block" />
                <span className="italic">{t.services.title2}</span>
              </h2>
            </div>
            <div className="flex items-end">
              <p className={`text-muted-foreground text-lg md:text-xl leading-relaxed transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.services.subtitle}
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {t.services.items.map((service, index) => (
              <Link
                href="#contact"
                key={index}
                className={`group bg-background p-8 md:p-10 hover:bg-secondary/50 transition-all duration-500 relative ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${300 + index * 80}ms` }}
              >
                {/* Number */}
                <span className="text-[11px] font-medium text-accent/60 tracking-[0.2em] mb-6 block">
                  {numbers[index]}
                </span>

                <h3 className="text-xl md:text-2xl font-light text-foreground mb-4 tracking-tight group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-[15px] mb-6">
                  {service.description}
                </p>

                {/* Arrow on hover */}
                <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                  <span className="text-xs uppercase tracking-[0.15em] font-medium">{t.services.learnMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>

                {/* Corner accent on hover */}
                <div className="absolute bottom-0 right-0 w-0 h-0 border-b-40 border-r-40 border-b-accent/20 border-r-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
