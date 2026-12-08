import { siteContent } from '../../lib/data'
import Link from 'next/link'

export default function PrimaryCTASection() {
  const { primaryCTA } = siteContent

  return (
    <section className="py-24 md:py-32 bg-[#0c2a49]">
      <div className="max-w-[750px] mx-auto px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
          {primaryCTA.headline}
        </h2>
        <p className="text-[18px] leading-[28px] text-white/70 mb-10">
          {primaryCTA.description}
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-secondary text-[#0c2a49] font-semibold text-[16px] leading-[24px] px-8 py-4 rounded-lg hover:bg-secondary-container transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c2a49]"
        >
          {primaryCTA.buttonText}
        </Link>
      </div>
    </section>
  )
}
