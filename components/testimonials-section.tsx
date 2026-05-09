"use client"

import { useRef, useEffect, useState } from "react"
import { useLanguage } from "@/context/language-context"

export function TestimonialsSection() {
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
      className="bg-primary text-primary-foreground overflow-hidden"
    >
      {/* ─── Featured Quote ─── */}
      <div className="py-24 md:py-32 border-b border-primary-foreground/10">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <div
              className={`flex items-center justify-center gap-4 mb-10 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}
            >
              <div className="w-8 h-px bg-[#8B5E34]" />
              <span className="eyebrow text-[#DCC9A6]/60">{t.testimonials.eyebrow}</span>
              <div className="w-8 h-px bg-[#8B5E34]" />
            </div>

            {/* Large italic quote */}
            <blockquote
              className={`font-serif italic text-primary-foreground/90 leading-[1.2] tracking-tight mb-10 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)" }}
            >
              &ldquo;{t.testimonials.featured.quote}&rdquo;
            </blockquote>

            <div className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <p className="font-sans font-medium text-primary-foreground text-base">
                {t.testimonials.featured.author}
              </p>
              <p className="font-sans text-[#DCC9A6]/60 text-sm mt-1">
                {t.testimonials.featured.role} &mdash; {t.testimonials.featured.location}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Section Header ─── */}
      <div className="container mx-auto px-6 lg:px-16 pt-20 pb-12">
        <h2
          className={`font-serif font-light text-primary-foreground leading-[0.92] tracking-tight transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ fontSize: "clamp(2.2rem, 4vw, 3.8rem)" }}
        >
          {t.testimonials.title1}{" "}
          <span className="italic text-[#DCC9A6]">{t.testimonials.title2}</span>
        </h2>
      </div>

      {/* ─── Testimonials Grid ─── */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 lg:px-16 pb-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-primary-foreground/10">
            {t.testimonials.items.map((testimonial, index) => (
              <div
                key={index}
                className={`group p-8 md:p-10 hover:bg-primary-foreground/5 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Open quote mark */}
                <span
                  className="font-serif text-[#8B5E34]/40 block mb-6 select-none"
                  style={{ fontSize: "5rem", lineHeight: "1" }}
                  aria-hidden
                >
                  &ldquo;
                </span>

                <blockquote className="font-sans text-primary-foreground/75 text-[16px] leading-[1.8] mb-8">
                  {testimonial.quote}
                </blockquote>

                <div className="pt-5 border-t border-primary-foreground/15">
                  <p className="font-sans font-medium text-primary-foreground text-sm">
                    {testimonial.author}
                  </p>
                  <p className="font-sans text-primary-foreground/50 text-[13px] mt-0.5">
                    {testimonial.role}
                  </p>
                  <p className="eyebrow text-[#8B5E34]/70 mt-2">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
