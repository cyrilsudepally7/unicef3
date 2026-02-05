'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const JOIN = 'https://docs.google.com/forms/d/e/1FAIpQLSfg4HZWJq5mziPO_JCWxFbju-MG3M8qricVpLi_hA5D67dsiw/viewform'

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image src="/images/hero-bg.png" alt="UNICEF volunteer with children" fill className="object-cover" priority quality={90} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
        >
          UNICEF UTD Chapter
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Advocating for children&apos;s rights and mobilizing our campus to support UNICEF&apos;s life-saving work worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href={JOIN} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-unicef-blue text-white font-semibold rounded-full hover:bg-unicef-blue-dark transition-all hover:scale-[1.03] shadow-lg">
            Join Our Chapter
          </a>
          <button onClick={scrollToAbout} className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all backdrop-blur-sm">
            Learn More
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        className="absolute bottom-0 left-0 right-0 z-10"
      >
        <div className="bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="max-w-5xl mx-auto px-6 py-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80">Student-led impact</p>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80">Advocacy &amp; fundraising</p>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/80">Local &amp; global initiatives</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
