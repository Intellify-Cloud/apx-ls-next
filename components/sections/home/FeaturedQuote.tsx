import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteContent } from '../../../lib/data'

// One strong client outcome instead of a testimonial wall.
export default function FeaturedQuote() {
  const { successOutcomes, homePage } = siteContent

  return (
    <section className="py-24 md:py-32 bg-[#F8F8F6]">
      <figure className="max-w-[850px] mx-auto px-6 text-center">
        <span className="block font-display text-[72px] leading-[40px] text-secondary mb-4" aria-hidden="true">&ldquo;</span>
        <blockquote className="font-display text-[24px] md:text-[32px] leading-[1.35] text-[rgb(12,42,73)]">
          {successOutcomes.quote}
        </blockquote>
        <figcaption className="mt-6 label-caps text-[rgba(12,42,73,0.6)]">{successOutcomes.quoteAuthor}</figcaption>
        <Link href={homePage.proof.linkUrl} className="group mt-10 inline-flex items-center gap-2 font-semibold text-[16px] text-orange-600 hover:text-[rgb(12,42,73)] transition-colors">
          {homePage.proof.linkText}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </figure>
    </section>
  )
}
