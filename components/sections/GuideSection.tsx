import Image from 'next/image'
import { siteContent } from '../../lib/data'

export default function GuideSection() {
  const { guideSection, team, clients } = siteContent
  const paragraphs = guideSection.paragraphs
  const stats = [
    { number: `${team.people.length}`, label: 'Specialist coaches' },
    { number: `${clients.list.length}+`, label: 'Partner organisations' },
    { number: '1:1 & teams', label: 'Coaching and workshops' },
  ]

  return (
    <section className="py-20 md:py-24 lg:py-32 bg-[#0c2a49]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center mb-4">
          <span className="label-caps text-secondary font-semibold">{guideSection.sectionTitle}</span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-on-surface text-center tracking-tight mb-4 max-w-[850px] mx-auto">
          {guideSection.headline}
        </h2>

        <div className="max-w-[850px] mx-auto space-y-3">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-[16px] leading-[26px] text-on-surface-variant text-center">
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[850px] mx-auto mt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-5 rounded-lg border border-white/[0.12] bg-white/[0.04]">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display font-bold text-[32px] leading-[40px] text-secondary">{stat.number}</dd>
              <dd className="mt-1 text-[14px] leading-[22px] text-on-surface-variant">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <span className="text-[13px] uppercase tracking-wider text-on-surface-variant/70">Accredited &amp; certified</span>
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-lg px-4 py-2 h-14 flex items-center">
              <Image src="/assets/textblock/ComenSA-Logo.png" alt="Comensa member" width={120} height={40} style={{ height: '36px', width: 'auto' }} />
            </div>
            <div className="bg-white rounded-lg px-4 py-2 h-14 flex items-center">
              <Image src="/assets/textblock/5-Lenses-Enneagram.png" alt="Five Lens People Development certified practitioner" width={120} height={40} style={{ height: '36px', width: 'auto' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

