"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, ArrowUpRight, ArrowRight } from "lucide-react"
import { Logo } from "@/components/logo"
import { useRef, useState, useEffect } from "react"
import { useLanguage } from "@/context/language-context"

export function Footer() {
  const ctaRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (ctaRef.current) {
      observer.observe(ctaRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <footer className="bg-foreground text-primary-foreground overflow-hidden">
      {/* Premium CTA Banner */}
      <div ref={ctaRef} className="relative border-b border-primary-foreground/10 overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 bg-linear-to-r from-accent/10 via-transparent to-accent/5" />

        <div className="container mx-auto px-6 lg:px-12 py-24 md:py-32 relative">
          <div className="max-w-6xl mx-auto">
            <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="max-w-xl">
                <p className="text-primary-foreground/50 uppercase tracking-[0.3em] text-xs mb-4 font-medium">
                  {t.footer.startProject}
                </p>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] text-balance">
                  {t.footer.letsCreate} <span className="italic">{t.footer.extraordinary}</span>
                </h3>
              </div>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-4 bg-accent text-accent-foreground px-10 py-6 text-[13px] font-medium tracking-[0.15em] uppercase hover:bg-accent/90 transition-all duration-300 group self-start"
              >
                {t.footer.requestQuote}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-5">
              <Link href="/" className="inline-block mb-8">
                <Logo variant="light" />
              </Link>
              <p className="text-primary-foreground/50 max-w-sm leading-relaxed mb-10 text-[15px]">
                {t.footer.tagline}
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-12 h-12 border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 hover:border-primary-foreground/30 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-primary-foreground/70" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 hover:border-primary-foreground/30 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-primary-foreground/70" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 hover:border-primary-foreground/30 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-primary-foreground/70" />
                </a>
              </div>
            </div>

            {/* Spacer */}
            <div className="hidden lg:block lg:col-span-2" />

            {/* Services */}
            <div className="lg:col-span-2">
              <h4 className="font-medium mb-6 uppercase tracking-[0.2em] text-[11px] text-primary-foreground/50">
                {t.footer.servicesTitle}
              </h4>
              <ul className="space-y-4">
                {t.footer.services.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-[15px] flex items-center gap-2 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="lg:col-span-3">
              <h4 className="font-medium mb-6 uppercase tracking-[0.2em] text-[11px] text-primary-foreground/50">
                {t.footer.companyTitle}
              </h4>
              <ul className="space-y-4">
                {t.footer.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-[15px] flex items-center gap-2 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-primary-foreground/10 mt-16 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-primary-foreground/40 text-sm">
                &copy; {new Date().getFullYear()} Escazu Wood Works and Contracting. {t.footer.copyright}
              </p>
              <div className="flex items-center gap-4 text-primary-foreground/40 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent/60 rounded-full" />
                  {t.footer.crafted}
                </div>
                <a
                  href="https://github.com/Andreyfjrd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-30 hover:opacity-70 transition-opacity duration-300"
                  aria-label="Designed by FD"
                >
                  <Image
                    src="/images/fd.png"
                    alt="FD"
                    width={20}
                    height={20}
                    className="object-contain invert"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
