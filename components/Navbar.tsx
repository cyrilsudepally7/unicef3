'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Team', href: '/team' },
  { name: 'Events', href: '/events' },
  { name: 'Donate', href: '/donate' },
  { name: 'Contact', href: '/contact' },
]

const JOIN = 'https://docs.google.com/forms/d/e/1FAIpQLSfg4HZWJq5mziPO_JCWxFbju-MG3M8qricVpLi_hA5D67dsiw/viewform'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const active = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Links - left */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className={`text-[13px] font-medium tracking-wide uppercase transition-colors relative py-2 ${
                  scrolled
                    ? active(l.href) ? 'text-unicef-blue' : 'text-text-primary hover:text-unicef-blue'
                    : active(l.href) ? 'text-white' : 'text-white/90 hover:text-white'
                }`}
              >
                {l.name}
                {active(l.href) && (
                  <span className={`absolute bottom-0 left-0 right-0 h-0.5 ${scrolled ? 'bg-unicef-blue' : 'bg-white'}`} />
                )}
              </Link>
            ))}
            <a
              href={JOIN}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[13px] font-bold tracking-wide uppercase px-5 py-2.5 rounded-full transition-all ${
                scrolled
                  ? 'bg-unicef-blue text-white hover:bg-unicef-blue-dark'
                  : 'bg-white text-unicef-blue hover:bg-white/90'
              }`}
            >
              Join
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2" aria-label="Toggle menu">
            <svg className={`w-6 h-6 ${scrolled ? 'text-text-primary' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>

          {/* Logo - right */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="UNICEF UTD Chapter"
              width={130}
              height={52}
              className={`h-11 w-auto transition-all ${scrolled ? '' : 'brightness-0 invert'}`}
              priority
            />
          </Link>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="lg:hidden bg-white rounded-xl shadow-lg mt-2 p-6 border border-border absolute left-4 right-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <Link
                  key={l.name}
                  href={l.href}
                  className={`text-base font-medium py-2 ${
                    active(l.href) ? 'text-unicef-blue' : 'text-text-primary hover:text-unicef-blue'
                  }`}
                >
                  {l.name}
                </Link>
              ))}
              <a
                href={JOIN}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold px-5 py-3 rounded-full bg-unicef-blue text-white hover:bg-unicef-blue-dark text-center mt-2"
              >
                Join
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
