'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backgroundColor: scrolled ? 'rgba(245,244,240,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid #D5D2CB' : '1px solid transparent',
        padding: scrolled ? '16px 56px' : '22px 56px',
      }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center transition-all duration-300"
    >
      <Link href="/" className="font-mono text-[12px] font-medium text-ink no-underline">
        Ademola Abdulhakeem
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        <Link href="#work" className="font-mono text-[11px] text-ink-2 no-underline hover:text-ink transition-colors">work</Link>
        <Link href="#stack" className="font-mono text-[11px] text-ink-2 no-underline hover:text-ink transition-colors">stack</Link>
        <Link href="#about" className="font-mono text-[11px] text-ink-2 no-underline hover:text-ink transition-colors">about</Link>
        <Link
          href="#contact"
          className="font-mono text-[11px] text-ink border border-rule px-4 py-[7px] rounded-sm no-underline transition-all duration-200 hover:bg-ink hover:text-bg hover:border-ink"
        >
          get in touch →
        </Link>
      </div>

      {/* Mobile: just a contact link */}
      <div className="flex md:hidden">
        <Link href="#contact" className="font-mono text-[11px] text-ink-2 no-underline">
          contact →
        </Link>
      </div>
    </motion.nav>
  )
}
