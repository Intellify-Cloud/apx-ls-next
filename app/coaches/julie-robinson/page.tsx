import { siteContent } from '../../../lib/data'
import CoachProfile from '../../../components/sections/coach/CoachProfile'

export const metadata = {
  title: {
    absolute: 'Julie Robinson | Executive Coach & Industrial/Organisational Psychologist | Apex Leadership Specialists',
  },
  description: 'Julie Robinson is an executive coach and Industrial/Organisational Psychologist supporting leaders with self-awareness, resilience, wellbeing, and sustainable performance.',
  alternates: { canonical: '/coaches/julie-robinson' },
}

export default function JulieRobinsonPage() {
  const julie = siteContent.team.people.find((p) => p.name === 'Julie Robinson')!

  return (
    <CoachProfile
      coach={julie}
      slug="julie-robinson"
      heroTitle="Executive Coach & Industrial/Organisational Psychologist"
      heroDescription="A mind-body approach to leadership, self-awareness, and wellbeing."
      cardDescription="A mind-body approach to leadership, self-awareness, and wellbeing."
      testimonialKeywords={['julie']}
    />
  )
}
