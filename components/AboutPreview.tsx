'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPreview() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-text-primary mb-8">About UNICEF at UTD</h2>
          <div className="w-16 h-1 bg-unicef-blue mx-auto mb-10" />
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8 max-w-3xl mx-auto">
            As the University of Texas at Dallas chapter of UNICEF USA, we bring together students passionate about creating lasting change for children around the world. Through advocacy, education, and fundraising, we amplify UNICEF&apos;s mission on our campus and empower the next generation of global citizens.
          </p>
          <p className="text-lg text-text-secondary leading-relaxed mb-12 max-w-3xl mx-auto">
            Every child deserves a fair chance. Together, we work to ensure children everywhere have access to the resources they need to thrive.
          </p>
          <Link href="/about" className="inline-flex items-center gap-2 text-unicef-blue font-semibold hover:text-unicef-blue-dark transition-colors group">
            Learn more about our mission
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
