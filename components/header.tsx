"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ArrowRight } from "lucide-react"
import { Logo } from "@/components/logo"
import { useLanguage } from "@/context/language-context"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { lang, toggleLang, t } = useLanguage()

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#projects", label: t.nav.portfolio },
    { href: "#about", label: t.nav.about },
    { href: "#process", label: t.nav.process },
  ]

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="relative z-10">
          <Logo variant={isScrolled ? "dark" : "light"} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative font-sans text-[11px] font-medium tracking-[0.25em] uppercase transition-all duration-300 group ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-[#F7F5F2]/70 hover:text-[#F7F5F2]"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300 ${
                  isScrolled ? "bg-accent" : "bg-[#DCC9A6]"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className={`font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 px-3 py-1.5 border ${
              isScrolled
                ? "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                : "border-[#F7F5F2]/20 text-[#F7F5F2]/60 hover:text-[#F7F5F2] hover:border-[#F7F5F2]/40"
            }`}
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
            <span className={`mx-1 ${isScrolled ? "text-border" : "text-[#F7F5F2]/20"}`}>|</span>
            <span className={lang === "es" ? "opacity-100" : "opacity-40"}>ES</span>
          </button>

          {/* CTA Button */}
          <Link
            href="#contact"
            className={`group inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.25em] uppercase px-7 py-4 transition-all duration-300 ${
              isScrolled
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "bg-[#F7F5F2] text-foreground hover:bg-[#DCC9A6]"
            }`}
          >
            {t.nav.getQuote}
            <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile Right Side */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={toggleLang}
            className={`font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-2.5 py-1 border transition-all duration-300 ${
              isScrolled
                ? "border-border text-muted-foreground"
                : "border-[#F7F5F2]/20 text-[#F7F5F2]/60"
            }`}
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
            <span className="opacity-30 mx-0.5">|</span>
            <span className={lang === "es" ? "opacity-100" : "opacity-40"}>ES</span>
          </button>

          <button
            className={`p-2 transition-colors ${isScrolled ? "text-foreground" : "text-[#F7F5F2]"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-background transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full px-6 py-8">
          <div className="flex items-center justify-between mb-16">
            <Logo variant="dark" />
            <button
              className="p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-col gap-1 flex-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-serif font-light text-foreground hover:text-accent py-5 border-b border-border/40 transition-all duration-400 ${
                  isMobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                }`}
                style={{
                  fontSize: "clamp(1.6rem, 5vw, 2rem)",
                  transitionDelay: isMobileMenuOpen ? `${index * 60}ms` : "0ms",
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contact"
            className="mt-10 flex items-center justify-center gap-3 bg-accent text-accent-foreground font-sans text-[11px] font-medium tracking-[0.3em] uppercase py-5 transition-all duration-300 hover:bg-accent/90"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {t.nav.getQuote}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
