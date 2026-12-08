import { siteContent } from '../../../lib/data'

// Calm, typographic testimonial wall: masonry columns, quote + attribution only.
export default function ClientStories() {
  const { testimonials, aboutPage } = siteContent

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#F8F8F6] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <p className="label-caps text-secondary font-semibold text-center mb-4">{aboutPage.stories.sectionTitle}</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[rgb(12,42,73)] text-center tracking-tight mb-14 md:mb-16">
          {aboutPage.stories.headline}
        </h2>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8">
          {testimonials.people.map((t) => (
            <figure key={`${t.name}-${t.company}`} className="break-inside-avoid mb-6 lg:mb-8 p-6 bg-white rounded-lg border border-[rgba(12,42,73,0.08)]">
              <blockquote className="text-[15px] leading-[25px] text-[rgba(12,42,73,0.8)]">
                &ldquo;{t.testimony}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[rgba(12,42,73,0.08)]">
                <span className="block font-semibold text-[15px] text-[rgb(12,42,73)]">{t.name}</span>
                <span className="block text-[12px] uppercase tracking-wider text-orange-600 mt-0.5">{t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
