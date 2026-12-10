import { siteContent } from '../../../lib/data'
import CoachProfile from '../../../components/sections/coach/CoachProfile'

export const metadata = {
  title: {
    absolute: 'Célia Senekal | Executive Coach | Apex Leadership Specialists',
  },
  description: 'Célia Senekal is an executive coach with expertise in psychology, corporate communications, and leadership development.',
  alternates: { canonical: '/coaches/celia-senekal' },
}

export default function CeliaSenekalPage() {
  const celia = siteContent.team.people.find((p) => p.image === '/assets/team/Celia-Senekal.png')!

  return (
    <CoachProfile
      coach={celia}
      slug="celia-senekal"
      heroTitle="Leadership & Emotional Intelligence Coach"
      heroDescription={celia.focus}
      cardDescription="Psychology-grounded coaching for authentic, confident leadership."
      testimonialKeywords={['celia', 'célia', 'senekal']}
    />
  )
}
