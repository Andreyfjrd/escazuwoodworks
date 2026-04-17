"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { useLanguage } from "@/context/language-context"

export function BeforeAfterSection() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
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

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value))
  }

  return (
    <section ref={sectionRef} className="py-32 md:py-40 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <p className={`text-accent uppercase tracking-[0.4em] text-xs mb-6 font-medium transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.beforeAfter.eyebrow}
              </p>
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight mb-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.beforeAfter.title1} <br className="hidden md:block" />
                <span className="italic">{t.beforeAfter.title2}</span>
              </h2>
              <p className={`text-muted-foreground text-lg md:text-xl leading-relaxed max-w-md mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {t.beforeAfter.subtitle}
              </p>
              <div className={`flex gap-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div>
                  <p className="text-4xl font-light text-foreground mb-2">200+</p>
                  <p className="text-muted-foreground text-sm uppercase tracking-wider">{t.beforeAfter.projectsCompleted}</p>
                </div>
                <div>
                  <p className="text-4xl font-light text-foreground mb-2">15+</p>
                  <p className="text-muted-foreground text-sm uppercase tracking-wider">{t.beforeAfter.yearsExperience}</p>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="relative aspect-4/3 overflow-hidden shadow-2xl">
                {/* After Image (Background) */}
                <Image
                  src="/images/after-renovation.jpg"
                  alt="After renovation"
                  fill
                  className="object-cover"
                />

                {/* Before Image (Overlay with clip) */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <Image
                    src="/images/before-renovation.jpg"
                    alt="Before renovation"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Slider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-primary-foreground z-10"
                  style={{ left: `${sliderPosition}%` }}
                >
                  {/* Handle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-primary-foreground shadow-xl flex items-center justify-center">
                    <div className="flex gap-1.5">
                      <div className="w-0 h-0 border-t-[6px] border-b-[6px] border-r-8 border-t-transparent border-b-transparent border-r-foreground/70" />
                      <div className="w-0 h-0 border-t-[6px] border-b-[6px] border-l-8 border-t-transparent border-b-transparent border-l-foreground/70" />
                    </div>
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute top-5 left-5 px-4 py-2 bg-foreground/90 text-primary-foreground text-xs font-medium uppercase tracking-wider z-20">
                  {t.beforeAfter.before}
                </div>
                <div className="absolute top-5 right-5 px-4 py-2 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-wider z-20">
                  {t.beforeAfter.after}
                </div>

                {/* Range Input */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={handleSliderChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  aria-label="Before and after comparison slider"
                />
              </div>

              <p className="text-center text-muted-foreground mt-6 text-sm tracking-wide">
                {t.beforeAfter.dragToCompare}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
