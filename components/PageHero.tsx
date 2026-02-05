'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface PageHeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
}

export default function PageHero({ title, subtitle, backgroundImage }: PageHeroProps) {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
      {backgroundImage ? (
        <div className="absolute inset-0 z-0">
          <Image src={backgroundImage} alt="" fill className="object-cover" priority quality={85} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/60" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-unicef-blue-dark to-unicef-blue" />
      )}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-16">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
