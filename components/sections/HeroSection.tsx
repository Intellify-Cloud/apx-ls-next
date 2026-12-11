import Image from 'next/image'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { siteContent } from '../../lib/data'

// Landing hero: one photo under a navy tint, a big all-caps headline,
// one line of copy, one call to action, and a scroll cue.
export default function HeroSection() {
  const { hero } = siteContent

  // "Lead with Clarity. Lead with Confidence." -> one sentence per line,
  // second line in brand orange.
  const [lineOne, ...rest] = hero.headline.split(/(?<=\.)\s+/)
  const lineTwo = rest.join(' ')

  return (
    <section className="relative min-h-[640px] h-[100svh] flex items-center justify-center overflow-hidden bg-[#0c2a49]">
      <Image
        src="/assets/hero/hero-mountain-right.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[75%_center]"
      />

      {/* Navy tint, a warm glow top right, and a fade into the next section */}
      <div className="absolute inset-0 bg-[#0c2a49]/75" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 85% 10%, rgba(247,141,30,0.18) 0%, transparent 55%)' }}
        aria-hidden="true"
      />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-b from-transparent to-[#0c2a49]" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 pt-20 text-center">
        <h1 className="font-display font-bold uppercase text-white text-[44px] sm:text-[64px] lg:text-[72px] xl:text-[92px] leading-[0.95] tracking-[-0.015em] mb-8">
          <span className="block">{lineOne}</span>
          {lineTwo && <span className="block text-secondary">{lineTwo}</span>}
        </h1>

        <p className="text-[18px] sm:text-[21px] font-light leading-[1.5] text-white/85 max-w-[640px] mx-auto mb-12">
          {hero.subline}
        </p>

        <a
          href={hero.ctaLink}
          className="group inline-flex items-center gap-3 px-6 sm:px-9 py-4 sm:py-5 rounded-md bg-secondary text-[#0c2a49] text-[13px] sm:text-[16px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.08em] whitespace-nowrap shadow-amber-btn transition-all duration-200 hover:bg-secondary-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c2a49]"
        >
          {hero.ctaText}
          <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>

      <a
        href="#clients"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll to the next section"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Scroll</span>
        <span className="flex items-start justify-center w-6 h-10 rounded-full border-2 border-current pt-1.5">
          <ChevronDown className="w-3.5 h-3.5 animate-bounce-subtle" aria-hidden="true" />
        </span>
      </a>
    </section>
  )
}
