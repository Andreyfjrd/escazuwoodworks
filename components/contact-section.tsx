"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", service: "", message: "",
  })
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden">

      {/* ─── Split Layout ─── */}
      <div className="grid lg:grid-cols-2 min-h-[800px]">

        {/* ─── Left Panel: Dark Atmospheric ─── */}
        <div className="relative bg-primary overflow-hidden">
          {/* Background image with overlay */}
          <div className="absolute inset-0">
            <Image
              src="/images/project-kitchen.jpg"
              alt="Luxury woodwork interior"
              fill
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/85" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-12 lg:px-14 py-20 lg:py-28">

            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`h-px bg-[#8B5E34] transition-all duration-700 ${isVisible ? "w-10" : "w-0"}`} />
              <span className={`eyebrow text-[#DCC9A6]/70 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
                {t.contact.eyebrow}
              </span>
            </div>

            {/* Headline */}
            <h2
              className={`font-serif font-light text-primary-foreground leading-[0.92] tracking-tight mb-6 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.8rem)" }}
            >
              {t.contact.title1}
              <br />
              <span className="italic text-[#DCC9A6]">{t.contact.title2}</span>
            </h2>

            <p
              className={`font-sans text-primary-foreground/60 text-lg leading-relaxed mb-12 max-w-sm transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {t.contact.subtitle}
            </p>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/50672399669?text=Buen%20d%C3%ADa%2C%20me%20pongo%20en%20contacto%20para%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20y%20coordinar%20una%20consulta%20inicial.%20Quedo%20a%20su%20disposici%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center gap-5 p-5 border border-green-500/20 bg-green-500/5 hover:bg-green-500/10 hover:border-green-500/30 transition-all duration-300 mb-8 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: "300ms" }}
            >
              <div className="w-12 h-12 bg-green-500/15 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <p className="font-sans font-medium text-primary-foreground text-[15px] group-hover:text-green-400 transition-colors">
                  {t.contact.whatsapp}
                </p>
                <p className="font-sans text-primary-foreground/50 text-sm mt-0.5">
                  {t.contact.fastestResponse}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
            </a>

            {/* Contact details */}
            <div
              className={`grid grid-cols-1 gap-4 mb-10 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="flex items-center gap-4">
                <Phone className="w-4 h-4 text-[#8B5E34] flex-shrink-0" />
                <div>
                  <p className="eyebrow text-primary-foreground/40 mb-0.5">{t.contact.phone}</p>
                  <p className="font-sans text-primary-foreground/80 text-[15px]">+506 7239 9669</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-4 h-4 text-[#8B5E34] flex-shrink-0" />
                <div>
                  <p className="eyebrow text-primary-foreground/40 mb-0.5">{t.contact.email}</p>
                  <p className="font-sans text-primary-foreground/80 text-[15px]">info@escazuwoodworks.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#8B5E34] flex-shrink-0 mt-1" />
                <div>
                  <p className="eyebrow text-primary-foreground/40 mb-0.5">{t.contact.serviceAreas}</p>
                  <p className="font-sans text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
                    {t.contact.serviceAreasText}
                  </p>
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div
              className={`flex flex-wrap gap-x-6 gap-y-2 transition-all duration-700 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}
            >
              {t.contact.badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#8B5E34] rounded-full" />
                  <span className="font-sans text-primary-foreground/50 text-xs">{badge}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Decorative bronze gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#8B5E34]/10 to-transparent pointer-events-none" />
        </div>

        {/* ─── Right Panel: Form ─── */}
        <div
          className={`bg-background flex items-center px-8 md:px-12 lg:px-14 py-20 lg:py-28 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="w-full max-w-lg">

            <h3 className="font-serif font-light text-foreground text-3xl tracking-tight mb-2">
              {t.contact.formTitle}{" "}
              <span className="italic">{t.contact.formTitleItalic}</span>
            </h3>
            <p className="font-sans text-muted-foreground text-sm mb-10">
              {t.contact.responseTime}
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block eyebrow text-foreground/60 mb-2">
                  {t.contact.fullName}
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-secondary/50 border-border/60 h-12 text-sm focus:border-accent focus-visible:ring-0 transition-colors font-sans"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block eyebrow text-foreground/60 mb-2">
                    {t.contact.emailLabel}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-secondary/50 border-border/60 h-12 text-sm focus:border-accent focus-visible:ring-0 transition-colors font-sans"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block eyebrow text-foreground/60 mb-2">
                    {t.contact.phoneLabel}
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+506 7239 9669"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-secondary/50 border-border/60 h-12 text-sm focus:border-accent focus-visible:ring-0 transition-colors font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block eyebrow text-foreground/60 mb-2">
                  {t.contact.serviceLabel}
                </label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-secondary/50 border border-border/60 h-12 text-sm focus:border-accent focus:outline-none transition-colors px-3 text-foreground font-sans"
                >
                  <option value="">{t.contact.selectService}</option>
                  <option value="carpentry">{t.contact.services.carpentry}</option>
                  <option value="furniture">{t.contact.services.furniture}</option>
                  <option value="kitchen">{t.contact.services.kitchen}</option>
                  <option value="bathroom">{t.contact.services.bathroom}</option>
                  <option value="renovation">{t.contact.services.renovation}</option>
                  <option value="property">{t.contact.services.property}</option>
                  <option value="other">{t.contact.services.other}</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block eyebrow text-foreground/60 mb-2">
                  {t.contact.messageLabel}
                </label>
                <Textarea
                  id="message"
                  placeholder={t.contact.messagePlaceholder}
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-secondary/50 border-border/60 resize-none text-sm focus:border-accent focus-visible:ring-0 transition-colors font-sans"
                  required
                />
              </div>

              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-3 bg-accent text-accent-foreground h-14 font-sans text-[11px] font-medium tracking-[0.3em] uppercase transition-all duration-400 hover:bg-accent/90"
              >
                {t.contact.submit}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>

    </section>
  )
}
