import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BadgeCheck, ChevronDown } from 'lucide-react'
import { siteContent } from '../../lib/data'
import PrimaryCTASection from '../../components/sections/PrimaryCTASection'

export const metadata: Metadata = {
  title: {
    absolute: 'Meet Our Executive Coaches | Apex Leadership Specialists South Africa',
  },
  description: "Meet the Apex Leadership coaching team, a curated group of Southern Africa's top executive and life coaches. Find the right coach for your leadership journey.",
}

// Coaches with a full profile page, keyed by accent-free name
const coachProfileLinks: Record<string, string> = {
  'Craig Stuart': '/coaches/craig-stuart',
  'Celia Senekal': '/coaches/celia-senekal',
  'Julie Robinson': '/coaches/julie-robinson',
}

const plain = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function CoachesPage() {
  const coaches = siteContent.team.people

  return (
    <>
      <header className="pt-36 pb-20 md:pt-44 md:pb-24 bg-[#0c2a49]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <p className="label-caps text-secondary font-semibold mb-4">Our Coaches</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Find the right coach for you
          </h1>
          <p className="text-[18px] leading-[30px] text-white/75">
            Great coaching depends on chemistry. Meet the team, and we'll help you find your match.
          </p>
        </div>
      </header>

      <section className="py-20 md:py-28 bg-[#F8F8F6]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
            {coaches.map((coach) => {
              const profileHref = coachProfileLinks[plain(coach.name)]

              return (
                <article key={coach.name} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)] flex flex-col overflow-hidden bg-white border border-[rgba(12,42,73,0.08)] rounded-lg">
                  <div className="relative aspect-[4/3] bg-[#e8ecef]">
                    <Image
                      src={coach.image}
                      alt={`${coach.name}, ${coach.role} at Apex Leadership Specialists`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="label-caps text-orange-600 mb-2">{coach.role}</p>
                    <h2 className="font-display text-[26px] font-bold text-[rgb(12,42,73)] tracking-tight mb-3">{coach.name}</h2>
                    <p className="text-[16px] leading-[26px] text-[rgba(12,42,73,0.7)] mb-5 flex-1">{coach.focus}</p>

                    <details className="group border-t border-[rgba(12,42,73,0.1)] pt-4 mb-5">
                      <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-[15px] text-[rgb(12,42,73)] [&::-webkit-details-marker]:hidden">
                        Qualifications
                        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <ul className="mt-4 space-y-2">
                        {coach.qualifications.map((q) => (
                          <li key={q} className="flex gap-2.5 text-[14px] leading-[22px] text-[rgba(12,42,73,0.7)]">
                            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" strokeWidth={1.5} />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </details>

                    <Link
                      href={profileHref || '/contact'}
                      className="group/link inline-flex items-center gap-2 text-orange-600 text-[16px] font-semibold hover:text-[rgb(12,42,73)] transition-colors"
                    >
                      {profileHref ? 'View profile' : `Talk to ${coach.name.split(' ')[0]}`}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <PrimaryCTASection />
    </>
  )
}
