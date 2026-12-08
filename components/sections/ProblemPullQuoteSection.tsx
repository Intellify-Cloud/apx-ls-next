import { siteContent } from '../../lib/data'

export default function ProblemPullQuoteSection() {
  const { problemSection } = siteContent
  const lastIndex = problemSection.description.length - 1

  return (
    <section className="w-full bg-[#F8F8F6]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 gap-8 text-center">
          <div className="flex justify-center">
            <span className="label-caps text-secondary font-semibold">
              {problemSection.sectionTitle}
            </span>
          </div>

          <blockquote className="relative max-w-[850px] mx-auto">
            <div
              className="absolute -top-8 -left-8 md:-left-12 text-[96px] leading-none font-display font-black text-secondary/15 pointer-events-none"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <p className="relative font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[rgb(12,42,73)]">
              {problemSection.headline}
            </p>
          </blockquote>

          <div className="space-y-5 max-w-[850px] mx-auto">
            {problemSection.description.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === lastIndex
                    ? 'font-inter text-[16px] leading-[26px] text-[rgb(12,42,73)] font-medium'
                    : 'font-inter text-[16px] leading-[26px] text-[rgba(12,42,73,0.7)]'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

