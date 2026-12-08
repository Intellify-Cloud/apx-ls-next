import { siteContent } from '../../lib/data'

export default function SuccessOutcomesSection() {
  const { successOutcomes } = siteContent

  return (
    <section className="py-20 md:py-24 lg:py-32 bg-[#0c2a49]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center mb-4">
          <span className="label-caps text-secondary font-semibold">{successOutcomes.sectionTitle}</span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-on-surface text-center tracking-tight mb-4 max-w-[850px] mx-auto">
          {successOutcomes.headline}
        </h2>

        <div className="max-w-[850px] mx-auto">
          <p className="text-[16px] leading-[26px] text-on-surface-variant text-center">
            {successOutcomes.description}
          </p>
        </div>

        <figure className="max-w-[750px] mx-auto mt-12 p-6 md:p-8 rounded-lg border-l-4 border-secondary bg-white/[0.05]">
          <blockquote className="font-display text-[20px] md:text-[22px] leading-[32px] text-white">
            &ldquo;{successOutcomes.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-[13px] font-semibold uppercase tracking-wider text-secondary">
            {successOutcomes.quoteAuthor}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

