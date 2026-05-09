"use client"

import { useRef, useEffect, useState } from "react"
import { useLanguage } from "@/context/language-context"

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-32 md:py-44 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-16">

        {/* ─── Header ─── */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 md:mb-28">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className={`h-px bg-accent transition-all duration-700 ${isVisible ? "w-10" : "w-0"}`} />
              <span className={`eyebrow text-accent transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
                {t.process.eyebrow}
              </span>
            </div>
            <h2
              className={`font-serif font-light text-foreground leading-[0.92] tracking-tight transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontSize: "clamp(2.8rem, 5vw, 5rem)" }}
            >
              {t.process.title1}
              <br />
              <span className="italic">{t.process.title2}</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p
              className={`font-sans text-muted-foreground text-lg leading-relaxed transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {t.process.subtitle}
            </p>
          </div>
        </div>

        {/* ─── Steps ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-border/60">
          {t.process.steps.map((step, index) => (
            <div
              key={index}
              className={`group relative p-8 md:p-10 border-border/60 transition-all duration-700 hover:bg-secondary/40 ${
                index % 3 !== 2 ? "lg:border-r" : ""
              } ${
                index < 3 ? "md:border-b lg:border-b" : ""
              } ${
                index % 2 === 0 ? "md:border-r" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Large background number */}
              <span
                className="absolute top-4 right-6 font-serif font-light text-border/60 select-none pointer-events-none"
                style={{ fontSize: "clamp(4rem, 6vw, 6rem)" }}
                aria-hidden
              >
                {step.number}
              </span>

              {/* Content */}
              <div className="relative z-10">
                <span className="eyebrow text-accent mb-6 block">{step.number}</span>
                <h3
                  className="font-serif font-light text-foreground mb-4 group-hover:text-accent transition-colors duration-300"
                  style={{ fontSize: "clamp(1.3rem, 1.8vw, 1.7rem)" }}
                >
                  {step.title}
                </h3>
                <p className="font-sans text-muted-foreground text-[15px] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom bronze accent line on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] bg-accent w-0 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* ─── Bottom note ─── */}
        <div className={`mt-16 flex items-start gap-6 transition-all duration-700 delay-800 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="w-10 h-px bg-accent/40 mt-3 flex-shrink-0" />
          <p className="font-sans text-muted-foreground text-[15px] leading-relaxed max-w-lg">
            Every step is managed by our own team — no subcontractors, no surprises. Your project is in the same hands from first sketch to final installation.
          </p>
        </div>

      </div>
    </section>
  )
}
