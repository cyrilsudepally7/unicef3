import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the UNICEF UTD Chapter.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" />
      <ContactSection />
    </>
  )
}
