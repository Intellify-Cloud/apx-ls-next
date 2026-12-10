import { siteContent } from '../../../lib/data'

// "How it works": three plain steps, no imagery.
export default function Steps() {
  const { process } = siteContent

  return (
    <section id="process" className="py-28 md:py-40 bg-white scroll-mt-20">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
        <p className="label-caps text-secondary font-semibold text-center mb-4">{process.sectionTitle}</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[rgb(12,42,73)] text-center tracking-tight mb-16 md:mb-24">
          {process.title}
        </h2>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-16">
          {process.steps.map((step) => (
            <li key={step.number} className="text-center">
              <span className="inline-flex w-20 h-20 md:w-24 md:h-24 items-center justify-center rounded-full border-[3px] border-secondary font-display font-bold text-[30px] md:text-[36px] text-[rgb(12,42,73)] mb-8">
                {Number(step.number)}
              </span>
              <h3 className="font-display text-[22px] font-bold text-[rgb(12,42,73)] mb-3">{step.title}</h3>
              <p className="text-[16px] leading-[26px] text-[rgba(12,42,73,0.7)] max-w-[280px] mx-auto">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
