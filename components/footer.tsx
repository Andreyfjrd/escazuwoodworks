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
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    if (ctaRef.current) observer.observe(ctaRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="bg-foreground text-primary-foreground overflow-hidden">

      {/* ─── Premium CTA Banner ─── */}
      <div
        ref={ctaRef}
        className="relative border-b border-primary-foreground/10 overflow-hidden"
      >
        {/* Warm ambient gradient */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 10% 50%, rgba(139,94,52,0.12) 0%, transparent 60%)" }} />

        <div className="container mx-auto px-6 lg:px-16 py-24 md:py-32 relative">
          <div
            className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="max-w-2xl">
              <p className="eyebrow text-primary-foreground/40 mb-5">{t.footer.startProject}</p>
              <h3
                className="font-serif font-light text-primary-foreground leading-[0.92] tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
              >
                {t.footer.letsCreate}{" "}
                <span className="italic text-[#DCC9A6]">{t.footer.extraordinary}</span>
              </h3>
            </div>

            <Link
              href="#contact"
              className="group inline-flex items-center gap-4 bg-[#8B5E34] text-[#F7F5F2] px-10 py-6 font-sans text-[11px] font-medium tracking-[0.3em] uppercase hover:bg-[#7a5230] transition-all duration-400 self-start"
            >
              {t.footer.requestQuote}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Main Footer ─── */}
      <div className="container mx-auto px-6 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-8">
              <Logo variant="light" />
            </Link>
            <p className="font-sans text-primary-foreground/45 max-w-sm leading-relaxed mb-10 text-[15px]">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3">
              {[
                { label: "Facebook", Icon: Facebook },
                { label: "Instagram", Icon: Instagram },
                { label: "LinkedIn", Icon: Linkedin },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 border border-primary-foreground/15 flex items-center justify-center hover:bg-[#8B5E34]/20 hover:border-[#8B5E34]/40 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-primary-foreground/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2" />

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="eyebrow text-primary-foreground/40 mb-6">{t.footer.servicesTitle}</h4>
            <ul className="space-y-4">
              {t.footer.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group font-sans text-primary-foreground/60 hover:text-primary-foreground text-[14px] transition-colors flex items-center gap-2"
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
            <h4 className="eyebrow text-primary-foreground/40 mb-6">{t.footer.companyTitle}</h4>
            <ul className="space-y-4">
              {t.footer.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group font-sans text-primary-foreground/60 hover:text-primary-foreground text-[14px] transition-colors flex items-center gap-2"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-primary-foreground/35 text-[13px]">
              &copy; {new Date().getFullYear()} Escazu Woodworks. {t.footer.copyright}
            </p>
            <div className="flex items-center gap-4 text-primary-foreground/35 text-[13px]">
              <span className="font-sans">{t.footer.crafted}</span>
              <span className="text-primary-foreground/20">·</span>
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
                  width={18}
                  height={18}
                  className="object-contain invert"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
