'use client'

import { motion } from 'framer-motion'

const IG = 'https://www.instagram.com/utdunicefclub/?hl=en'

export default function DonateSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true, margin: '-100px' }} className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-unicef-blue-lighter text-unicef-blue mb-8">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-6">Every Gift Matters</h2>
          <p className="text-lg text-text-secondary leading-relaxed mb-6">
            Your donations directly support UNICEF&apos;s programs that provide vaccines, clean water, nutrition, education, and emergency relief to children in need around the world. Through our chapter, you can be part of a global movement to ensure every child has a fair chance.
          </p>
          <p className="text-text-secondary leading-relaxed mb-10">
            Whether through campus fundraising drives or direct contributions, every gift—no matter the size—helps create lasting change.
          </p>
          <button disabled className="inline-flex items-center gap-2 px-8 py-4 bg-gray-300 text-gray-600 font-semibold rounded-full cursor-not-allowed mb-6">
            Donate (Link Coming Soon)
          </button>
          <p className="text-sm text-text-muted mb-8">Our direct donation link is being set up. In the meantime, follow our Instagram for active fundraising campaigns.</p>
          <div className="pt-8 border-t border-border">
            <p className="text-text-secondary mb-4">Follow us for active fundraising campaigns</p>
            <a href={IG} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 text-unicef-blue font-semibold border border-unicef-blue rounded-full hover:bg-unicef-blue hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/><circle cx="12" cy="12" r="3.5"/><circle cx="18.406" cy="5.594" r="1.44"/></svg>
              Follow @utdunicefclub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
