import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import TeamGrid from '@/components/TeamGrid'

export const metadata: Metadata = {
  title: 'Executive Board',
  description: 'Meet the student leaders of the UNICEF UTD Chapter.',
}

export default function TeamPage() {
  return (
    <>
      <PageHero title="Executive Board" subtitle="The dedicated students leading our chapter" />
      <TeamGrid />
    </>
  )
}
