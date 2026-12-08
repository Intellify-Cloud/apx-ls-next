import { siteContent } from '../../../lib/data'

export default function AboutIntro() {
  const { aboutPage } = siteContent

  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-[#0c2a49]">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <p className="label-caps text-secondary font-semibold mb-4">{aboutPage.sectionTitle}</p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-8">
          {aboutPage.headline}
        </h1>
        <div className="space-y-5">
          {aboutPage.intro.map((paragraph, index) => (
            <p key={index} className="text-[18px] leading-[30px] text-white/75">{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
