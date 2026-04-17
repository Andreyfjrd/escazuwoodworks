"use client"

import { useRef, useEffect, useState } from "react"
import { Quote } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function TestimonialsSection() {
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
    <section ref={sectionRef} className="py-32 md:py-40 bg-background relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute right-0 top-1/4 w-24 h-px bg-linear-to-l from-accent/40 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-8 h-px bg-accent" />
              <p className={`text-accent uppercase tracking-[0.4em] text-xs font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.testimonials.eyebrow}
              </p>
              <div className="w-8 h-px bg-accent" />
            </div>
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {t.testimonials.title1} <span className="italic">{t.testimonials.title2}</span>
            </h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {t.testimonials.items.map((testimonial, index) => (
              <div
                key={index}
                className={`group bg-secondary/30 p-8 lg:p-10 transition-all duration-700 hover:bg-secondary/50 relative ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-accent/20 mb-6 rotate-180" strokeWidth={1} />

                <blockquote className="text-foreground text-[17px] leading-relaxed mb-10">
                  {testimonial.quote}
                </blockquote>

                <div className="pt-6 border-t border-border/50">
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-muted-foreground text-sm mt-1">
                    {testimonial.role}
                  </p>
                  <p className="text-accent/70 text-sm mt-1">
                    {testimonial.location}
                  </p>
                </div>

                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
