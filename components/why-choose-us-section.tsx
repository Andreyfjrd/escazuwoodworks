"use client"

import { useRef, useEffect, useState } from "react"
import { useLanguage } from "@/context/language-context"

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  const numbers = ["01", "02", "03", "04"]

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
      id="about"
      className="py-32 md:py-40 bg-primary text-primary-foreground relative overflow-hidden"
    >
      {/* Decorative accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-48 bg-linear-to-b from-transparent via-accent/40 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-accent" />
                <p className={`text-primary-foreground/50 uppercase tracking-[0.4em] text-xs font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {t.whyChooseUs.eyebrow}
                </p>
              </div>
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-tight mb-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.whyChooseUs.title1} <br className="hidden md:block" />
                <span className="italic">{t.whyChooseUs.title2}</span> <br className="hidden md:block" />
                {t.whyChooseUs.title3}
              </h2>
              <p className={`text-primary-foreground/60 text-lg leading-relaxed mb-12 max-w-md transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.whyChooseUs.subtitle}
              </p>

              {/* Stats */}
              <div className={`grid grid-cols-3 gap-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div>
                  <p className="text-4xl lg:text-5xl font-light text-primary-foreground">15+</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mt-2">{t.whyChooseUs.years}</p>
                </div>
                <div>
                  <p className="text-4xl lg:text-5xl font-light text-primary-foreground">500+</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mt-2">{t.whyChooseUs.projects}</p>
                </div>
                <div>
                  <p className="text-4xl lg:text-5xl font-light text-primary-foreground">100%</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mt-2">{t.whyChooseUs.satisfaction}</p>
                </div>
              </div>
            </div>

            {/* Right - Reasons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-primary-foreground/10">
              {t.whyChooseUs.items.map((reason, index) => (
                <div
                  key={index}
                  className={`bg-primary p-8 hover:bg-primary-foreground/5 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <span className="text-[11px] font-medium text-accent tracking-[0.2em] mb-4 block">
                    {numbers[index]}
                  </span>
                  <h3 className="text-lg font-medium mb-3 tracking-tight group-hover:text-accent transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-primary-foreground/50 leading-relaxed text-sm">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
