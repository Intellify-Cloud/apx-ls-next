import Link from 'next/link'
import { ArrowRight, BookOpen, Lightbulb, User } from 'lucide-react'
import { siteContent } from '../../../lib/data'

const icons: Record<string, React.ReactNode> = {
  Leadership: <User className="w-6 h-6" strokeWidth={1.5} />,
  Learning: <BookOpen className="w-6 h-6" strokeWidth={1.5} />,
  Strategy: <Lightbulb className="w-6 h-6" strokeWidth={1.5} />,
}

// Three core services, one line each. Full detail on /services.
export default function ServicesTeaser() {
  const { services } = siteContent.homePage

  return (
    <section className="py-24 md:py-32 bg-[#0c2a49]">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
        <p className="label-caps text-secondary font-semibold text-center mb-4">{services.sectionTitle}</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center tracking-tight mb-14 md:mb-16">
          {services.headline}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {services.items.map((item) => (
            <div key={item.title} className="text-center">
              <div className="w-12 h-12 mx-auto rounded-lg bg-secondary/10 flex items-center justify-center text-secondary mb-5">
                {icons[item.icon]}
              </div>
              <h3 className="font-display text-[22px] font-bold text-white mb-2">{item.title}</h3>
              <p className="text-[16px] leading-[26px] text-white/70 max-w-[280px] mx-auto">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link href={services.linkUrl} className="group inline-flex items-center gap-2 font-semibold text-[16px] text-secondary hover:text-white transition-colors">
            {services.linkText}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
