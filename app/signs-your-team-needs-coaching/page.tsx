import type { Metadata } from 'next'
import SignsArticle from '../../components/sections/signs/SignsArticle'
import PrimaryCTASection from '../../components/sections/PrimaryCTASection'

export const metadata: Metadata = {
  title: '5 Signs Your Leadership Team Needs Coaching',
  description: 'Communication breakdowns, disengaged high performers, unhealthy conflict, reactive leaders and no succession plan: the five signs your leadership team needs coaching, and what to do about each.',
  alternates: { canonical: '/signs-your-team-needs-coaching' },
}

export default function SignsPage() {
  return (
    <>
      <SignsArticle />
      <PrimaryCTASection />
    </>
  )
}
