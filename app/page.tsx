import type { Metadata } from 'next'
import HeroSection from '../components/sections/HeroSection'
import LogoStrip from '../components/sections/home/LogoStrip'
import SignsTeaser from '../components/sections/home/SignsTeaser'
import ServicesTeaser from '../components/sections/home/ServicesTeaser'
import Steps from '../components/sections/home/Steps'
import FeaturedQuote from '../components/sections/home/FeaturedQuote'
import PrimaryCTASection from '../components/sections/PrimaryCTASection'

export const metadata: Metadata = {
  title: {
    absolute: 'Apex Leadership Specialists | Executive Coaching & Leadership Development South Africa',
  },
  description: 'Executive coaching, team workshops and people development strategy for South African leaders. Book a free 30-minute discovery call.',
}

// Lean home page: one idea per section, detail lives on inner pages.
// Promise -> proof -> problem -> offer -> plan -> proof -> call to action
export default function Home() {
  return (
    <>
      <HeroSection />
      <LogoStrip />
      <SignsTeaser />
      <ServicesTeaser />
      <Steps />
      <FeaturedQuote />
      <PrimaryCTASection />
    </>
  )
}
