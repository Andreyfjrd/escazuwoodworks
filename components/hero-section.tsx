"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import { WoodAccent } from "@/components/wood-accent"
import { useLanguage } from "@/context/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-woodwork.jpg"
          alt="Premium custom woodwork interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-foreground/95 via-foreground/70 to-foreground/30" />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/50 via-transparent to-foreground/20" />
      </div>

      {/* Decorative Wood Accent - Top Right */}
      <div className="absolute top-0 right-0 z-10 hidden lg:block">
        <WoodAccent variant="corner" className="rotate-90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-32 pb-32">
        <div className="max-w-4xl">
          {/* Tagline with wood accent */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-px bg-linear-to-r from-accent to-transparent" />
            <p className="text-primary-foreground/70 uppercase tracking-[0.4em] text-xs font-medium animate-fade-up">
              {t.hero.tagline}
            </p>
          </div>

          <div className="overflow-hidden mb-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-light text-primary-foreground leading-[0.95] tracking-tight animate-fade-up animation-delay-100">
              <span className="block">{t.hero.title1}</span>
              <span className="block mt-1">{t.hero.title2}</span>
              <span className="block mt-1 italic font-normal text-primary-foreground/90">{t.hero.title3}</span>
            </h1>
          </div>

          <div className="overflow-hidden mb-14">
            <p className="text-lg md:text-xl text-primary-foreground/70 max-w-xl leading-relaxed animate-fade-up animation-delay-200">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-300">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 py-7 rounded-none text-[13px] font-medium tracking-[0.15em] uppercase group transition-all duration-300"
            >
              <Link href="#projects">
                {t.hero.viewPortfolio}
                <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 hover:border-primary-foreground/50 px-10 py-7 rounded-none text-[13px] font-medium tracking-[0.15em] uppercase transition-all duration-300"
            >
              <Link href="#contact">{t.hero.requestConsultation}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-foreground/40 backdrop-blur-sm border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between py-6">
            <div className="hidden md:flex items-center gap-16">
              <div className="text-center">
                <p className="text-3xl font-light text-primary-foreground">15+</p>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mt-1">{t.hero.yearsExperience}</p>
              </div>
              <div className="w-px h-10 bg-primary-foreground/20" />
              <div className="text-center">
                <p className="text-3xl font-light text-primary-foreground">500+</p>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mt-1">{t.hero.projectsCompleted}</p>
              </div>
              <div className="w-px h-10 bg-primary-foreground/20" />
              <div className="text-center">
                <p className="text-3xl font-light text-primary-foreground">100%</p>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mt-1">{t.hero.clientSatisfaction}</p>
              </div>
            </div>

            {/* Scroll Indicator */}
            <Link
              href="#services"
              className="flex items-center gap-3 text-primary-foreground/60 hover:text-primary-foreground/80 transition-colors group ml-auto"
            >
              <span className="text-xs uppercase tracking-[0.2em]">{t.hero.explore}</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
