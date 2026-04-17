"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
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
    { href: "#property-services", label: t.nav.propertyServices },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.05)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link href="/" className="relative group">
          <Logo variant={isScrolled ? "dark" : "light"} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium tracking-widest uppercase transition-all duration-300 relative group ${
                isScrolled
                  ? 'text-muted-foreground hover:text-foreground'
                  : 'text-primary-foreground/80 hover:text-primary-foreground'
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1.5 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                isScrolled ? 'bg-accent' : 'bg-primary-foreground'
              }`} />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className={`flex items-center gap-1.5 text-[13px] font-medium tracking-widest uppercase transition-all duration-300 px-3 py-1.5 border ${
              isScrolled
                ? 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/40'
                : 'border-primary-foreground/30 text-primary-foreground/80 hover:text-primary-foreground hover:border-primary-foreground/60'
            }`}
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? "opacity-100" : "opacity-50"}>EN</span>
            <span className={`${isScrolled ? 'text-border' : 'text-primary-foreground/30'}`}>|</span>
            <span className={lang === "es" ? "opacity-100" : "opacity-50"}>ES</span>
          </button>

          <Button
            asChild
            className={`rounded-none px-8 py-6 text-[13px] font-medium tracking-[0.15em] uppercase transition-all duration-300 group ${
              isScrolled
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-primary-foreground text-foreground hover:bg-primary-foreground/95'
            }`}
          >
            <Link href="#contact">
              {t.nav.getQuote}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Button>
        </div>

        {/* Mobile right side */}
        <div className="lg:hidden flex items-center gap-3">
          {/* Language Toggle Mobile */}
          <button
            onClick={toggleLang}
            className={`flex items-center gap-1 text-[11px] font-medium tracking-widest uppercase transition-all duration-300 px-2.5 py-1 border ${
              isScrolled
                ? 'border-border text-muted-foreground hover:text-foreground'
                : 'border-primary-foreground/30 text-primary-foreground/80'
            }`}
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
            <span className="opacity-30">|</span>
            <span className={lang === "es" ? "opacity-100" : "opacity-40"}>ES</span>
          </button>

          <button
            className={`p-2 transition-colors ${
              isScrolled ? 'text-foreground' : 'text-primary-foreground'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 top-16 bg-background/98 backdrop-blur-xl transition-all duration-500 ${
        isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}>
        <nav className="container mx-auto px-6 py-12 flex flex-col gap-1">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-2xl font-light text-foreground hover:text-accent transition-all duration-300 py-4 border-b border-border/50 ${
                isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-none text-sm font-medium tracking-wider uppercase mt-8"
          >
            <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
              {t.nav.getQuote}
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
