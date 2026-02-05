'use client'

import { motion } from 'framer-motion'

export default function MissionSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true, margin: '-100px' }} className="text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-6">Our Mission</h2>
          <div className="w-16 h-1 bg-unicef-blue mx-auto mb-10" />
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            UNICEF UTD exists to mobilize our campus community in support of UNICEF&apos;s global mission for children. We educate students about the challenges facing children worldwide, advocate for policies that protect their rights, and raise funds to support UNICEF&apos;s life-saving programs in health, education, emergency relief, and child protection. Together, we believe every child deserves the opportunity to survive, thrive, and reach their full potential.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
