"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowDown } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex flex-col overflow-hidden">
      {/* ─── Background Image ─── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-woodwork.jpg"
          alt="Premium custom woodwork interior"
          fill
          className="object-cover scale-105"
          style={{ animation: "slow-drift 20s ease-in-out infinite alternate" }}
          priority
        />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        {/* Warm bronze tint */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 20% 60%, rgba(58,36,24,0.4) 0%, transparent 70%)" }} />
      </div>

      {/* ─── Main Content ─── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full container mx-auto px-6 lg:px-16 pt-28">
          <div className="max-w-5xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-5 mb-10 animate-luxury-fade animation-delay-200">
              <div
                className="h-px bg-gradient-to-r from-[#8B5E34] to-transparent animate-line-draw animation-delay-300"
                style={{ width: "48px" }}
              />
              <span className="eyebrow text-[#DCC9A6]/80">
                {t.hero.tagline}
              </span>
            </div>

            {/* Headline */}
            <div className="mb-8 overflow-hidden">
              <h1
                className="font-serif font-light text-[#F7F5F2] leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(4rem, 10vw, 9.5rem)" }}
              >
                <span className="block animate-luxury-reveal animation-delay-300">
                  {t.hero.title1}
                </span>
                <span className="block italic text-[#DCC9A6] animate-luxury-reveal animation-delay-500">
                  {t.hero.title2}
                </span>
              </h1>
            </div>

            {/* Subheadline */}
            <p
              className="font-sans font-light text-[#F7F5F2]/60 leading-relaxed max-w-lg mb-12 animate-luxury-reveal animation-delay-600"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}
            >
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-luxury-reveal animation-delay-700">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-3 bg-[#8B5E34] text-[#F7F5F2] px-10 py-[18px] font-sans text-[11px] font-medium tracking-[0.35em] uppercase transition-all duration-500 hover:bg-[#7a5230] hover:gap-5 self-start"
              >
                {t.hero.cta1}
                <ArrowRight className="w-4 h-4 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#projects"
                className="inline-flex items-center gap-3 border border-[#F7F5F2]/25 text-[#F7F5F2]/80 px-10 py-[18px] font-sans text-[11px] font-medium tracking-[0.35em] uppercase transition-all duration-500 hover:border-[#DCC9A6]/50 hover:text-[#F7F5F2] self-start"
              >
                {t.hero.cta2}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div className="relative z-10 border-t border-[#F7F5F2]/10 animate-luxury-fade animation-delay-1000">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="flex items-center justify-between py-6 md:py-8">

            {/* Stats */}
            <div className="hidden md:flex items-center gap-12 lg:gap-16">
              <div className="text-center">
                <p className="font-serif font-light text-[#F7F5F2] text-3xl lg:text-4xl">15+</p>
                <p className="eyebrow text-[#F7F5F2]/45 mt-1">{t.hero.yearsExperience}</p>
              </div>
              <div className="w-px h-10 bg-[#F7F5F2]/15" />
              <div className="text-center">
                <p className="font-serif font-light text-[#F7F5F2] text-3xl lg:text-4xl">500+</p>
                <p className="eyebrow text-[#F7F5F2]/45 mt-1">{t.hero.projectsCompleted}</p>
              </div>
              <div className="w-px h-10 bg-[#F7F5F2]/15" />
              <div className="text-center">
                <p className="font-serif font-light text-[#F7F5F2] text-3xl lg:text-4xl">100%</p>
                <p className="eyebrow text-[#F7F5F2]/45 mt-1">{t.hero.clientSatisfaction}</p>
              </div>
            </div>

            {/* Scroll indicator */}
            <Link
              href="#services"
              className="ml-auto flex items-center gap-3 text-[#F7F5F2]/50 hover:text-[#DCC9A6] transition-colors duration-300 group"
            >
              <span className="eyebrow">{t.hero.explore}</span>
              <div className="w-10 h-10 border border-[#F7F5F2]/20 flex items-center justify-center group-hover:border-[#DCC9A6]/40 transition-colors duration-300">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
