import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteContent } from '../../../lib/data'

// Problem + self-diagnosis in one section: just the five sign titles, detail lives on its own page.
export default function SignsTeaser() {
  const { signs } = siteContent.homePage
  const { fiveSigns } = siteContent

  return (
    <section className="py-24 md:py-32 bg-[#F8F8F6]">
      <div className="max-w-[900px] mx-auto px-6">
        <p className="label-caps text-secondary font-semibold text-center mb-4">{signs.sectionTitle}</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[rgb(12,42,73)] text-center tracking-tight mb-12 md:mb-16">
          {signs.headline}
        </h2>

        <ol className="divide-y divide-[rgba(12,42,73,0.12)] border-y border-[rgba(12,42,73,0.12)]">
          {fiveSigns.signs.map((sign) => (
            <li key={sign.number} className="flex items-baseline gap-6 py-5">
              <span className="font-display font-bold text-[20px] text-secondary w-10 shrink-0">{sign.number}</span>
              <span className="font-manrope font-medium text-[18px] md:text-[20px] leading-[28px] text-[rgb(12,42,73)]">{sign.title}</span>
            </li>
          ))}
        </ol>

        <div className="text-center mt-10">
          <Link href={signs.linkUrl} className="group inline-flex items-center gap-2 font-semibold text-[16px] text-orange-600 hover:text-[rgb(12,42,73)] transition-colors">
            {signs.linkText}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
