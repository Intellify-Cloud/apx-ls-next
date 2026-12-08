import Image from 'next/image'
import { Brain, ShieldCheck, Users } from 'lucide-react'
import { siteContent } from '../../../lib/data'

const icons: Record<string, React.ReactNode> = {
  Users: <Users className="w-6 h-6" strokeWidth={1.5} />,
  Brain: <Brain className="w-6 h-6" strokeWidth={1.5} />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" strokeWidth={1.5} />,
}

export default function Approach() {
  const { approach } = siteContent.aboutPage

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
        <p className="label-caps text-secondary font-semibold text-center mb-4">{approach.sectionTitle}</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[rgb(12,42,73)] text-center tracking-tight mb-14 md:mb-16">
          {approach.headline}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {approach.items.map((item) => (
            <div key={item.title} className="text-center">
              <div className="w-12 h-12 mx-auto rounded-lg bg-secondary/10 flex items-center justify-center text-orange-600 mb-5">
                {icons[item.icon]}
              </div>
              <h3 className="font-display text-[22px] font-bold text-[rgb(12,42,73)] mb-2">{item.title}</h3>
              <p className="text-[16px] leading-[26px] text-[rgba(12,42,73,0.7)] max-w-[280px] mx-auto">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center gap-10">
          <Image src="/assets/textblock/ComenSA-Logo.png" alt="Comensa member" width={140} height={48} style={{ height: '40px', width: 'auto' }} />
          <Image src="/assets/textblock/5-Lenses-Enneagram.png" alt="Five Lens People Development certified practitioner" width={140} height={48} style={{ height: '48px', width: 'auto' }} />
        </div>
      </div>
    </section>
  )
}
