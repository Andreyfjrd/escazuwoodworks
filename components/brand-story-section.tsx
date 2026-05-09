"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function BrandStorySection() {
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
      id="about"
      className="relative bg-primary text-primary-foreground overflow-hidden"
    >
      <div className="grid lg:grid-cols-2 min-h-[700px]">

        {/* ─── Left: Image Panel ─── */}
        <div
          className={`relative min-h-[400px] lg:min-h-[700px] img-zoom-container transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src="/images/project-kitchen.jpg"
            alt="Premium woodwork craftsmanship"
            fill
            className="object-cover"
          />
          {/* Warm overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />

          {/* Floating stat badge */}
          <div
            className={`absolute bottom-8 left-8 bg-[#8B5E34] px-8 py-6 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <p className="font-serif font-light text-[#F7F5F2] text-4xl">500+</p>
            <p className="eyebrow text-[#DCC9A6]/80 mt-1">Projects Completed</p>
          </div>
        </div>

        {/* ─── Right: Story Content ─── */}
        <div className="flex flex-col justify-center px-8 md:px-12 lg:px-16 xl:px-20 py-20 lg:py-28">

          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8">
            <div className={`h-px bg-[#8B5E34] transition-all duration-700 ${isVisible ? "w-10" : "w-0"}`} />
            <span className={`eyebrow text-[#DCC9A6]/70 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
              {t.brandStory.eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h2
            className={`font-serif font-light text-primary-foreground leading-[0.92] tracking-tight mb-10 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ fontSize: "clamp(2.4rem, 4vw, 4rem)" }}
          >
            {t.brandStory.title1}
            <br />
            <span className="italic text-[#DCC9A6]">{t.brandStory.title2}</span>
          </h2>

          {/* Body */}
          <div
            className={`space-y-5 mb-10 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <p className="font-sans text-primary-foreground/70 text-[17px] leading-[1.75]">
              {t.brandStory.body1}
            </p>
            <p className="font-sans text-primary-foreground/70 text-[17px] leading-[1.75]">
              {t.brandStory.body2}
            </p>
          </div>

          {/* Quote */}
          <blockquote
            className={`font-serif italic text-[#DCC9A6]/60 text-lg leading-relaxed border-l-2 border-[#8B5E34]/50 pl-6 mb-12 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            {t.brandStory.quote}
          </blockquote>

          {/* Stats */}
          <div
            className={`flex gap-10 mb-12 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <div>
              <p className="font-serif font-light text-primary-foreground text-4xl">{t.brandStory.stat1Value}</p>
              <p className="eyebrow text-primary-foreground/45 mt-1">{t.brandStory.stat1Label}</p>
            </div>
            <div className="w-px h-14 bg-primary-foreground/15 self-center" />
            <div>
              <p className="font-serif font-light text-primary-foreground text-4xl">{t.brandStory.stat3Value}</p>
              <p className="eyebrow text-primary-foreground/45 mt-1">{t.brandStory.stat3Label}</p>
            </div>
          </div>

          {/* CTA */}
          <Link
            href="#process"
            className={`group inline-flex items-center gap-3 text-[#DCC9A6] border-b border-[#DCC9A6]/30 pb-1 font-sans text-[13px] font-medium tracking-[0.2em] uppercase hover:border-[#DCC9A6]/70 transition-all duration-300 self-start ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "500ms" }}
          >
            {t.brandStory.cta}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>
      </div>

      {/* Decorative ambient light */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full opacity-5 pointer-events-none" style={{ background: "radial-gradient(circle, #8B5E34, transparent)" }} />
    </section>
  )
}
