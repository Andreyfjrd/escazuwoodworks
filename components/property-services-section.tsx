"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Settings,
  Eye,
  Package,
  TrendingUp,
  Palmtree,
  HeartHandshake,
  ArrowRight,
} from "lucide-react"
import { useLanguage } from "@/context/language-context"

const icons = [Settings, Eye, Package, TrendingUp, Palmtree, HeartHandshake]

export function PropertyServicesSection() {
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
      id="property-services"
      className="py-32 md:py-40 bg-secondary/30"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div className="lg:sticky lg:top-32">
              <p className={`text-accent uppercase tracking-[0.4em] text-xs mb-6 font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.propertyServices.eyebrow}
              </p>
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight mb-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.propertyServices.title1} <br className="hidden md:block" />
                <span className="italic">{t.propertyServices.title2}</span> <br className="hidden md:block" />
                {t.propertyServices.title3}
              </h2>
              <p className={`text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.propertyServices.subtitle}
              </p>

              <div className={`space-y-4 mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-accent" />
                  <span className="text-foreground">{t.propertyServices.trust1}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-accent" />
                  <span className="text-foreground">{t.propertyServices.trust2}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-accent" />
                  <span className="text-foreground">{t.propertyServices.trust3}</span>
                </div>
              </div>

              <Button
                asChild
                className={`bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-7 rounded-none text-sm font-medium tracking-wider uppercase group transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Link href="#contact">
                  {t.propertyServices.cta}
                  <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-px bg-border/50">
              {t.propertyServices.items.map((service, index) => {
                const Icon = icons[index]
                return (
                  <div
                    key={index}
                    className={`group p-8 bg-background hover:bg-secondary/50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${300 + index * 75}ms` }}
                  >
                    <div className="mb-6">
                      <Icon className="w-7 h-7 text-accent transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-3 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
