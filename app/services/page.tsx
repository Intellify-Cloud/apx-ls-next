import type { Metadata } from 'next'
import { BookOpen, Lightbulb, Mic, User, Users } from 'lucide-react'
import PrimaryCTASection from '../../components/sections/PrimaryCTASection'

export const metadata: Metadata = {
  title: {
    absolute: 'Leadership Coaching & Development Services | Apex Leadership Specialists',
  },
  description: 'Executive and resilience coaching, facilitated team learning, people development strategy, keynote talks and A Hero\'s Story, tailored for South African leaders and teams.',
}

const services = [
  {
    id: 'coaching',
    title: 'Leadership & Resilience Coaching',
    icon: User,
    intro: 'One-on-one or small-group coaching that helps leaders understand themselves, stay steady under pressure, and lead with intention.',
    fit: [
      'You want to become a more effective, self-aware leader.',
      "You're navigating a new role, a growing team, or a period of change.",
      'You want a confidential space to think, reflect and grow.',
    ],
  },
  {
    id: 'facilitated-learning',
    title: 'Facilitated Learning',
    icon: BookOpen,
    intro: 'Interactive, challenge-based sessions that give leadership teams practical tools and a shared language for working together.',
    fit: [
      'Your team is skilled but struggles to function as a unit.',
      'Communication, trust or accountability have become friction points.',
      'You need a skilled outsider to hold space for a difficult conversation.',
    ],
  },
  {
    id: 'people-strategy',
    title: 'People Development Strategy',
    icon: Lightbulb,
    intro: 'We work alongside your leadership to design programmes for culture, talent development and succession.',
    fit: [
      "You're thinking about succession and need future leaders.",
      'Your people strategy feels reactive rather than intentional.',
      'You want to give your best talent a reason to stay and grow.',
    ],
  },
  {
    id: 'keynotes',
    title: 'Keynote Talks',
    icon: Mic,
    intro: 'Real stories and hard-won insight from the Global South, for conferences, summits and strategy days.',
    fit: [
      'Leading through uncertainty: lessons from the Global South.',
      'The self-aware leader: how knowing yourself changes how you lead.',
      'Building resilience in high-performance teams.',
    ],
    fitLabel: 'Popular topics',
  },
  {
    id: 'heros-story',
    title: "A Hero's Story",
    icon: Users,
    intro: 'Extraordinary people sharing stories of achievement and adversity, to inspire and reconnect your team.',
    fit: [
      'Company conferences and year-end functions.',
      'Leadership off-sites and culture days.',
      'Moments of transition, challenge or celebration.',
    ],
    fitLabel: 'Ideal for',
  },
]

export default function ServicesPage() {
  return (
    <>
      <header className="pt-36 pb-20 md:pt-44 md:pb-24 bg-[#0c2a49]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <p className="label-caps text-secondary font-semibold mb-4">Services</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            What we do
          </h1>
          <p className="text-[18px] leading-[30px] text-white/75">
            Every engagement is tailored to your people, your context and your goals.
          </p>
        </div>
      </header>

      <section className="bg-white">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12 divide-y divide-[rgba(12,42,73,0.1)]">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.id}
                id={service.id}
                className="py-14 md:py-16 grid grid-cols-1 md:grid-cols-[72px_1fr] gap-4 md:gap-8 scroll-mt-24"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-orange-600">
                  <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-display text-[26px] md:text-[32px] leading-[1.2] font-bold text-[rgb(12,42,73)] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-[18px] leading-[30px] text-[rgba(12,42,73,0.8)] mb-6 max-w-[680px]">
                    {service.intro}
                  </p>
                  <h3 className="label-caps text-orange-600 mb-3">{service.fitLabel ?? 'Ideal when'}</h3>
                  <ul className="space-y-2">
                    {service.fit.map((item) => (
                      <li key={item} className="flex gap-3 text-[16px] leading-[26px] text-[rgba(12,42,73,0.75)]">
                        <span className="mt-[10px] h-1.5 w-1.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <PrimaryCTASection />
    </>
  )
}
