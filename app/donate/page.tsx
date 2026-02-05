import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import DonateSection from '@/components/DonateSection'

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support UNICEF UTD Chapter\'s mission to help children around the world.',
}

export default function DonatePage() {
  return (
    <>
      <PageHero title="Support Our Work" subtitle="Your generosity helps us make a difference for children worldwide" />
      <DonateSection />
    </>
  )
}
