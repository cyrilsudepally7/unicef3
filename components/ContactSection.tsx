'use client'

import { motion } from 'framer-motion'

const IG = 'https://www.instagram.com/utdunicefclub/?hl=en'
const GM = 'https://groupme.com/join_group/103741840/DzQsif95'

export default function ContactSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true, margin: '-100px' }} className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-unicef-blue-lighter text-unicef-blue mb-8">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-6">Get in Touch</h2>
          <p className="text-lg text-text-secondary leading-relaxed mb-10">
            Have questions about UNICEF UTD, want to collaborate, or interested in getting involved? We&apos;d love to hear from you. Send us an email and a member of our executive board will respond as soon as possible.
          </p>
          <a href="mailto:sxh220069@utdallas.edu" className="inline-flex items-center gap-2 px-8 py-4 bg-unicef-blue text-white font-semibold rounded-full hover:bg-unicef-blue-dark transition-all hover:scale-[1.03] shadow-lg mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            Email Us
          </a>
          <p className="text-sm text-text-muted mb-12">
            You can also reach any board member directly from the <a href="/team" className="text-unicef-blue hover:underline">Team page</a>.
          </p>
          <div className="pt-8 border-t border-border">
            <p className="text-text-secondary mb-6">Or connect with us on social media</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={IG} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 text-text-primary font-medium border border-border rounded-full hover:border-unicef-blue hover:text-unicef-blue transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/><circle cx="12" cy="12" r="3.5"/><circle cx="18.406" cy="5.594" r="1.44"/></svg>
                Instagram
              </a>
              <a href={GM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 text-text-primary font-medium border border-border rounded-full hover:border-unicef-blue hover:text-unicef-blue transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                GroupMe
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
