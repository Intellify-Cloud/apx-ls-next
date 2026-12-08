"use client"

import { useState, useEffect } from 'react'
import { siteContent } from '../../lib/data'

const heroImages = [
  '/assets/hero/11.jpg',
  '/assets/hero/12.jpg',
  '/assets/hero/13.jpg',
  '/assets/hero/5.jpg',
  '/assets/hero/7.jpg',
]

export default function HeroSection() {
  const { hero } = siteContent
  const [currentIndex, setCurrentIndex] = useState(0)
  const [fadeToBlack, setFadeToBlack] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeToBlack(true)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % heroImages.length)
        setFadeToBlack(false)
      }, 1500)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-[95vh] flex items-center justify-center overflow-hidden bg-[#0c2a49]">
      <div className="absolute inset-0">
        {heroImages.map((img, index) => (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
            style={{ opacity: index === currentIndex ? 1 : 0 }}
          >
            <img
              src={img}
              alt="Executive coaching and leadership development background"
              className="w-full h-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            <div
              className="absolute inset-0 bg-black transition-opacity duration-[1500ms] ease-in-out"
              style={{ opacity: fadeToBlack ? 1 : 0 }}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(12,42,73,0.4) 0%, rgba(26,64,104,0.4) 50%, rgba(12,42,73,0.4) 100%)' }} />

      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(247,141,30,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-6 max-w-[850px] mx-auto">

        <h1 className="font-display font-black text-[42px] leading-[44px] sm:text-[52px] sm:leading-[54px] lg:text-[63px] lg:leading-[63px] text-white uppercase mb-6 break-words">
          {hero.headline}
        </h1>
        <p className="text-[21px] font-[300] leading-[28px] text-white/90 mb-10 max-w-[850px] mx-auto">
          {hero.subline}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={hero.ctaLink}
            className="inline-flex items-center px-7 py-3.5 bg-[#f78d1e] text-[#0c2a49] text-[16px] leading-[24px] font-semibold rounded-[12px] transition-all duration-200 hover:bg-[#e07b12] hover:shadow-amber-btn active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f78d1e]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c2a49] relative z-10"
          >
            {hero.ctaText}
          </a>
          <a
            href={hero.secondaryCtaLink}
            className="inline-flex items-center px-7 py-3.5 border border-white/40 text-white text-[16px] leading-[24px] font-semibold rounded-[12px] transition-colors duration-200 hover:border-[#f78d1e] hover:text-[#f78d1e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f78d1e]/50"
          >
            {hero.secondaryCtaText}
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[128px] pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #0c2a49)' }} aria-hidden="true" />
    </section>
  )
}

