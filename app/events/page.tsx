import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import InstagramCTA from '@/components/InstagramCTA'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Stay updated on UNICEF UTD Chapter events and campaigns.',
}

export default function EventsPage() {
  return (
    <>
      <PageHero title="Events" subtitle="Join us at our upcoming events and campaigns" />
      <InstagramCTA />
    </>
  )
}
