'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface TeamMember {
  name: string
  role: string
  major: string
  imageSrc: string
  email: string
  phone?: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Seher Hasan',
    role: 'Co-President',
    major: 'Neuroscience',
    imageSrc: '/images/seher-hasan.png',
    email: 'sxh220069@utdallas.edu',
    phone: '3164095909',
  },
  {
    name: 'Swaroop Prakash',
    role: 'Co-President',
    major: 'Psychology, Minor: Business',
    imageSrc: '/images/swaroop-prakash.png',
    email: 'sxp210301@utdallas.edu',
    phone: '4696629182',
  },
  {
    name: 'Kristine Narita',
    role: 'Vice President',
    major: 'Biology & Healthcare Studies',
    imageSrc: '/images/kristine-narita.png',
    email: 'kan210002@utdallas.edu',
    phone: '2149859299',
  },
  {
    name: 'Azin Aneez',
    role: 'Secretary',
    major: 'Neuroscience',
    imageSrc: '/images/azin-aneez.png',
    email: 'azin.aneez@utdallas.edu',
    phone: '4693252319',
  },
  {
    name: 'Aleeza Qureshi',
    role: 'Treasurer',
    major: 'Healthcare Studies',
    imageSrc: '/images/aleeza-qureshi.png',
    email: 'aleeza.qureshi@utdallas.edu',
    phone: '2142359692',
  },
  {
    name: 'Yasmin Garda',
    role: 'Events Chair',
    major: 'Biomedical Sciences',
    imageSrc: '/images/yasmin-garda.png',
    email: 'yasmin.garda@utdallas.edu',
  },
  {
    name: 'Rishabh Thatte',
    role: 'Volunteer Chair',
    major: 'Neuroscience',
    imageSrc: '/images/rishabh-thatte.png',
    email: 'rat220002@utdallas.edu',
    phone: '2149732742',
  },
  {
    name: 'Melissa Zamora',
    role: 'Fundraising Co-Chair',
    major: 'Finance',
    imageSrc: '/images/melissa-zamora.png',
    email: 'melissa.zamora@utdallas.edu',
    phone: '8283100273',
  },
  {
    name: 'Akhil Nelapolu',
    role: 'Fundraising Co-Chair',
    major: 'Biology',
    imageSrc: '/images/akhil-nelapolu.png',
    email: 'akhil.nelapolu@utdallas.edu',
    phone: '8178072083',
  },
  {
    name: 'Mehreen Gilani',
    role: 'Social Media Chair',
    major: 'Biology',
    imageSrc: '/images/mehreen-gilani.png',
    email: 'mehreen.gilani@utdallas.edu',
  },
]

export default function TeamGrid() {
  const presidents = teamMembers.slice(0, 2)
  const execFull = teamMembers.slice(2, 8)
  const execLast = teamMembers.slice(8)

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Leadership — Co-Presidents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-text-muted mb-10">
            Leadership
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-16">
            {presidents.map((m, i) => (
              <MemberCard key={m.email} member={m} delay={i * 0.1} />
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="w-20 h-px bg-border mx-auto mb-16" />

        {/* Executive Board */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-text-muted mb-10">
            Executive Board
          </p>

          {/* Full rows — 6 members fill 2 complete rows of 3 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {execFull.map((m, i) => (
              <MemberCard key={m.email} member={m} delay={i * 0.08} />
            ))}
          </div>

          {/* Centered last row — Akhil & Mehreen */}
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-8 mt-12">
            {execLast.map((m, i) => (
              <div key={m.email} className="w-full sm:w-[280px]">
                <MemberCard member={m} delay={i * 0.08 + 0.48} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function MemberCard({ member, delay }: { member: TeamMember; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, margin: '-50px' }}
      className="text-center group"
    >
      <div className="relative w-36 h-36 mx-auto mb-5 rounded-full overflow-hidden bg-unicef-blue-lighter ring-2 ring-border ring-offset-2 ring-offset-white">
        <Image
          src={member.imageSrc}
          alt={member.name}
          fill
          className="object-cover"
          sizes="144px"
        />
      </div>

      <h3 className="font-serif text-xl font-bold text-text-primary mb-0.5">
        {member.name}
      </h3>
      <p className="text-unicef-blue font-semibold text-sm mb-1">
        {member.role}
      </p>
      <p className="text-text-secondary text-sm mb-4">
        {member.major}
      </p>

      <a
        href={`mailto:${member.email}`}
        className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-sm font-semibold text-unicef-blue border border-unicef-blue/40 rounded-full hover:bg-unicef-blue hover:text-white hover:border-unicef-blue transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Contact
      </a>
    </motion.div>
  )
}
