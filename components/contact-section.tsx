"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Check } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden">
      {/* Top section with form */}
      <div className="py-32 md:py-40 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left - Header & Info */}
              <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-accent" />
                  <p className="text-accent uppercase tracking-[0.4em] text-xs font-medium">
                    {t.contact.eyebrow}
                  </p>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight mb-8">
                  {t.contact.title1} <br />
                  <span className="italic">{t.contact.title2}</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-md">
                  {t.contact.subtitle}
                </p>

                {/* Quick Contact */}
                <div className="space-y-6 mb-12">
                  <a
                    href="https://wa.me/50600000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 p-5 bg-green-500/5 border border-green-500/20 hover:bg-green-500/10 transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 bg-green-500/10 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground group-hover:text-green-700 transition-colors">
                        {t.contact.whatsapp}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {t.contact.fastestResponse}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-green-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 p-4 bg-secondary/50">
                      <Phone className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{t.contact.phone}</p>
                        <p className="text-foreground text-sm">+506 0000 0000</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-secondary/50">
                      <Mail className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{t.contact.email}</p>
                        <p className="text-foreground text-sm">info@escazuwoodworks.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Areas */}
                <div className="p-6 bg-secondary/30 border-l-2 border-accent">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground mb-2">{t.contact.serviceAreas}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {t.contact.serviceAreasText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Form */}
              <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="bg-card p-8 md:p-10 shadow-sm border border-border/50">
                  <h3 className="text-2xl font-light text-foreground mb-8 tracking-tight">
                    {t.contact.formTitle} <span className="italic">{t.contact.formTitleItalic}</span>
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[11px] font-medium text-foreground mb-2 uppercase tracking-[0.15em]"
                      >
                        {t.contact.fullName}
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder={t.contact.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-background border-border/80 rounded-none h-12 text-sm focus:border-accent transition-colors"
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[11px] font-medium text-foreground mb-2 uppercase tracking-[0.15em]"
                        >
                          {t.contact.emailLabel}
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-background border-border/80 rounded-none h-12 text-sm focus:border-accent transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[11px] font-medium text-foreground mb-2 uppercase tracking-[0.15em]"
                        >
                          {t.contact.phoneLabel}
                        </label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+506 0000 0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="bg-background border-border/80 rounded-none h-12 text-sm focus:border-accent transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-[11px] font-medium text-foreground mb-2 uppercase tracking-[0.15em]"
                      >
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-background border border-border/80 rounded-none h-12 text-sm focus:border-accent focus:outline-none transition-colors px-3 text-foreground"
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
                      <label
                        htmlFor="message"
                        className="block text-[11px] font-medium text-foreground mb-2 uppercase tracking-[0.15em]"
                      >
                        {t.contact.messageLabel}
                      </label>
                      <Textarea
                        id="message"
                        placeholder={t.contact.messagePlaceholder}
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-background border-border/80 rounded-none resize-none text-sm focus:border-accent transition-colors"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-14 rounded-none text-[13px] font-medium tracking-[0.15em] uppercase group"
                    >
                      {t.contact.submit}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <p className="text-muted-foreground text-xs text-center">
                      {t.contact.responseTime}
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust indicators strip */}
      <div className="bg-secondary/50 border-y border-border/50">
        <div className="container mx-auto px-6 lg:px-12 py-8">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {t.contact.badges.map((item) => (
              <div key={item} className="flex items-center gap-2 text-muted-foreground text-sm">
                <Check className="w-4 h-4 text-accent" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
