import { siteContent } from '../../../lib/data'
import CoachProfile from '../../../components/sections/coach/CoachProfile'

export const metadata = {
  title: {
    absolute: 'Craig Stuart | Executive Coach | Apex Leadership Specialists',
  },
  description: 'Craig Stuart is an executive coach passionate about helping individuals and teams unlock their potential through increased self-awareness, emotional intelligence, and improved thinking.',
  alternates: { canonical: '/coaches/craig-stuart' },
}

export default function CraigStuartPage() {
  const craig = siteContent.team.people.find((p) => p.name === 'Craig Stuart')!

  return (
    <CoachProfile
      coach={craig}
      slug="craig-stuart"
      heroTitle="Self-Leadership & Relational Coach"
      heroDescription={craig.focus}
      cardDescription="Driven and authentic, Craig helps teams unlock potential through self-awareness."
      testimonialKeywords={['craig']}
    />
  )
}
