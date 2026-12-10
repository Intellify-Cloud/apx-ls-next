import { Quote } from 'lucide-react'
import { siteContent } from '../../../lib/data'
import CoachHero from '../CoachHero'
import Coach2TextColumnSection from '../Coach2TextColumnSection'
import Coach3Card from '../Coach3Card'
import CoachCTA from '../CoachCTA'
import LogoStrip from '../home/LogoStrip'
import PersonJsonLd from '../../PersonJsonLd'

type Coach = (typeof siteContent.team.people)[number]

interface CoachProfileProps {
  coach: Coach
  slug: string
  /** Big headline in the hero, e.g. "Self-Leadership & Relational Coach" */
  heroTitle: string
  heroDescription: string
  cardDescription: string
  /** Lower-case words that mark a testimonial as being about this coach */
  testimonialKeywords: string[]
}

/**
 * One layout for every dedicated coach page:
 * hero → about + qualifications → how I help → approach → testimonials (if any)
 * → client logos → contact CTA.
 */
export default function CoachProfile({
  coach,
  slug,
  heroTitle,
  heroDescription,
  cardDescription,
  testimonialKeywords,
}: CoachProfileProps) {
  const firstName = coach.name.split(' ')[0]
  const imageAlt = `${coach.name}, ${coach.role.toLowerCase()} in South Africa`

  const testimonials = siteContent.testimonials.people.filter((t) => {
    const text = `${t.name} ${t.testimony}`.toLowerCase()
    return testimonialKeywords.some((k) => text.includes(k))
  })

  const approachItems = coach.whatIDo || []
  const approachSubtitle = approachItems.map((i) => `${i.title}.`).join(' ')

  return (
    <>
      <PersonJsonLd
        name={coach.name}
        jobTitle={coach.role}
        description={coach.focus}
        image={`https://apexleadership.co.za${encodeURI(coach.image)}`}
        url={`https://apexleadership.co.za/coaches/${slug}`}
      />

      <CoachHero
        name={coach.name}
        title={heroTitle}
        description={heroDescription}
        cardDescription={cardDescription}
        image={coach.image}
        imageAlt={imageAlt}
        coachId={slug}
      />

      <Coach2TextColumnSection
        title={`About ${firstName}`}
        text={coach.aboutCraig || ''}
        qualifications={coach.qualifications || []}
        image={coach.image}
        imageAlt={imageAlt}
      />

      {coach.howIHelp && <CoachHowIHelp text={coach.howIHelp} />}

      {approachItems.length > 0 && (
        <Coach3Card items={approachItems} subtitle={approachSubtitle} />
      )}

      {testimonials.length > 0 && (
        <CoachTestimonials firstName={firstName} items={testimonials.slice(0, 6)} />
      )}

      <LogoStrip />

      <CoachCTA coachId={slug} />
    </>
  )
}

/** "How I can help": intro paragraphs, then the bullet list that follows them. */
function CoachHowIHelp({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
  const paragraphs = blocks.filter((b) => !b.startsWith('•'))
  // A closing line such as "The people who benefit the most from my coaching are:"
  // introduces the list, so show it above the bullets rather than with the intro.
  const listLead = paragraphs.length > 1 && paragraphs[paragraphs.length - 1].endsWith(':')
    ? paragraphs.pop()
    : undefined
  const bullets = blocks
    .filter((b) => b.startsWith('•'))
    .flatMap((b) => b.split('\n'))
    .map((line) => line.replace(/^[•\-*\s]+/, '').trim())
    .filter(Boolean)

  return (
    <section className="py-24 md:py-32 bg-[#F8F8F6]">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <p className="label-caps text-secondary font-semibold text-center mb-4">How I can help</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[rgb(12,42,73)] text-center tracking-tight mb-12">
          Who I work with
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-[16px] leading-[27px] text-[rgba(12,42,73,0.75)]">{p}</p>
            ))}
          </div>

          {bullets.length > 0 && (
            <div>
            {listLead && (
              <p className="text-[16px] leading-[26px] font-medium text-[rgb(12,42,73)] mb-4">{listLead}</p>
            )}
            <ul className="divide-y divide-[rgba(12,42,73,0.1)] border-y border-[rgba(12,42,73,0.1)]">
              {bullets.map((b, i) => (
                <li key={i} className="flex gap-4 py-4 text-[16px] leading-[25px] text-[rgb(12,42,73)]">
                  <span className="mt-[9px] w-2 h-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function CoachTestimonials({
  firstName,
  items,
}: {
  firstName: string
  items: typeof siteContent.testimonials.people
}) {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <p className="label-caps text-secondary font-semibold text-center mb-4">Testimonials</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[rgb(12,42,73)] text-center tracking-tight mb-14">
          What clients say about {firstName}
        </h2>

        <div className={items.length >= 3 ? 'columns-1 md:columns-2 lg:columns-3 gap-6' : 'max-w-[680px] mx-auto'}>
          {items.map((t, i) => (
            <figure key={i} className="break-inside-avoid mb-6 p-7 rounded-lg bg-[#F8F8F6] border border-[rgba(12,42,73,0.08)]">
              <Quote className="w-6 h-6 text-secondary mb-4" aria-hidden="true" />
              <blockquote className="text-[15px] leading-[25px] text-[rgba(12,42,73,0.8)] mb-5">
                {t.testimony}
              </blockquote>
              <figcaption>
                <p className="font-display font-bold text-[15px] text-[rgb(12,42,73)]">{t.name}</p>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-secondary">{t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
