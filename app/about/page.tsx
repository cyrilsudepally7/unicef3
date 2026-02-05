import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import MissionSection from '@/components/MissionSection'
import PillarsSection from '@/components/PillarsSection'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about the UNICEF UTD Chapter\'s mission, values, and commitment to children worldwide.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle="Empowering students to create lasting change for children around the world" backgroundImage="/images/about-hero-bg.png" />
      <MissionSection />
      <PillarsSection />
    </>
  )
}
