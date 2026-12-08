import type { Metadata } from 'next'
import AboutIntro from '../../components/sections/about/AboutIntro'
import Approach from '../../components/sections/about/Approach'
import ClientStories from '../../components/sections/about/ClientStories'
import PrimaryCTASection from '../../components/sections/PrimaryCTASection'

export const metadata: Metadata = {
  title: {
    absolute: 'About Apex Leadership Specialists | People Development Consultancy South Africa',
  },
  description: 'Apex Leadership Specialists is a South African people development consultancy helping individuals and teams understand and achieve their true potential through coaching and facilitated learning.',
}

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <Approach />
      <ClientStories />
      <PrimaryCTASection />
    </>
  )
}
