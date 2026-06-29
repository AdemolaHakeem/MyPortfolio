'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Typing phrases ── */
const PHRASES = ['that ship.', 'people use.', 'that matter.', 'from scratch.']

/* ── Entrance animation variants ── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

/* ─────────────────────────────────────────────────────────
   Mini project preview components
   Each represents the landing page of a real project
───────────────────────────────────────────────────────── */

function BrowserChrome({ url }: { url: string }) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 border-b border-rule flex-shrink-0"
      style={{ background: '#EDEAE4' }}
    >
      <div className="flex gap-1.5 flex-shrink-0">
        <div className="w-2 h-2 rounded-full" style={{ background: '#FF5F57' }} />
        <div className="w-2 h-2 rounded-full" style={{ background: '#FEBC2E' }} />
        <div className="w-2 h-2 rounded-full" style={{ background: '#28C840' }} />
      </div>
      <div
        className="flex-1 rounded text-center truncate"
        style={{
          background: '#F5F4F0',
          fontSize: 9,
          fontFamily: 'var(--font-mono)',
          color: '#6B6B6B',
          padding: '2px 8px',
        }}
      >
        {url}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────
   Stacked card config
   Order: index 0 = back, index 2 = front (top)
───────────────────────────────────────────────────────── */
const CARDS = [
  {
    id: 'curriq',
    url: 'curriq.com',
    image: '/curriq.png',
    stack: { rotate: -7, x: -22, y: 22, scale: 0.96 },
    fan: { rotate: -14, x: -145, y: 28, scale: 0.95 },
  },
  {
    id: 'campusshop',
    url: 'campusshop.com',
    image: '/campusshop.png',
    stack: { rotate: -2, x: -7, y: 10, scale: 0.98 },
    fan: { rotate: 0, x: 0, y: 0, scale: 1 },
  },
  {
    id: 'tallyng',
    url: 'tallyng.com',
    image: '/tallyng.png',
    stack: { rotate: 3, x: 8, y: -4, scale: 1 },
    fan: { rotate: 14, x: 145, y: 28, scale: 0.95 },
  },
]

/* ─────────────────────────────────────────────────────────
   Main Hero
───────────────────────────────────────────────────────── */
export function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [hovered, setHovered] = useState(false)

  /* Typing effect */
  useEffect(() => {
    const word = PHRASES[phraseIdx]
    let t: ReturnType<typeof setTimeout>

    if (!isDeleting) {
      if (displayed.length < word.length) {
        t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 68)
      } else {
        t = setTimeout(() => setIsDeleting(true), 2400)
      }
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setIsDeleting(false)
        setPhraseIdx(i => (i + 1) % PHRASES.length)
      }
    }
    return () => clearTimeout(t)
  }, [displayed, phraseIdx, isDeleting])

  return (
    <section className="max-w-[1200px] mx-auto px-14 max-sm:px-6 pt-[164px] pb-20 border-b border-rule">
      <div className="flex items-center gap-8 xl:gap-16">

        {/* ── Left: text content ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 min-w-0"
        >
          {/* Eyebrow */}
          <motion.div variants={item} className="flex items-center gap-2.5 mb-7">
            <span className="w-[7px] h-[7px] rounded-full bg-accent animate-pulse flex-shrink-0" />
            <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-ink-2">
              Currently shipping →{' '}
              <strong className="text-ink font-medium">Tallyng</strong>
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={item}
            className="font-display text-[clamp(40px,5.5vw,80px)] leading-[1.02] tracking-[-0.025em] mb-7"
          >
            I build web
            <br />
            products
            <br />
            <em className="text-ink-2">{displayed}</em>
            <span
              aria-hidden="true"
              className="inline-block w-[3px] bg-ink-2 rounded-[1px] ml-1 animate-cursor-blink"
              style={{ height: '0.72em', marginBottom: '-0.05em' }}
            />
          </motion.h1>

          {/* Sub */}
          <motion.p variants={item} className="text-[15px] text-ink-2 leading-[1.75] max-w-[360px]">
            Full-stack developer. I take ideas from zero to live
            marketplaces, SaaS tools, and platforms people actually use.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={item}
            className="flex max-sm:flex-col gap-0 mt-14 pt-8 border-t border-rule"
          >
            <div className="flex-1 pr-10 mr-10 border-r border-rule max-sm:border-r-0 max-sm:border-b max-sm:pb-5 max-sm:mb-5 max-sm:pr-0 max-sm:mr-0">
              <div className="font-display text-[40px] leading-none mb-1">03</div>
              <div className="font-mono text-[10px] text-ink-2 tracking-[0.06em] uppercase">Products shipped</div>
            </div>
            <div className="flex-1 pr-10 mr-10 border-r border-rule max-sm:border-r-0 max-sm:border-b max-sm:pb-5 max-sm:mb-5 max-sm:pr-0 max-sm:mr-0">
              <div className="font-display text-[40px] leading-none mb-1">01</div>
              <div className="font-mono text-[10px] text-ink-2 tracking-[0.06em] uppercase">In progress</div>
            </div>
            <div className="flex-1">
              <div className="font-display text-[40px] leading-none mb-1">2+</div>
              <div className="font-mono text-[10px] text-ink-2 tracking-[0.06em] uppercase">Years building</div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Right: stacked project previews (desktop only) ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex items-center justify-center relative flex-shrink-0"
          style={{ width: 420, height: 400 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {CARDS.map((card, i) => {
            const pos = hovered ? card.fan : card.stack
            return (
              <motion.div
                key={card.id}
                animate={{
                  rotate: pos.rotate,
                  x: pos.x,
                  y: pos.y,
                  scale: pos.scale,
                }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  position: 'absolute',
                  zIndex: hovered ? (i === 1 ? 10 : 5) : CARDS.length - i,
                  width: 268,
                  height: 330,
                  background: '#F5F4F0',
                  border: '1px solid #D5D2CB',
                  borderRadius: 10,
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <BrowserChrome url={card.url} />
                <div className="relative flex-1 overflow-hidden" style={{ height: 'calc(100% - 33px)' }}>
                  <Image
                    src={card.image}
                    alt={card.id}
                    fill
                    style={{ objectFit: 'contain', objectPosition: 'top' }}
                  />
                </div>

              </motion.div>
            )
          })}

          {/* Hover hint */}
          <motion.p
            animate={{ opacity: hovered ? 0 : 1, y: hovered ? 4 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute font-mono text-ink-2 tracking-[0.08em] uppercase"
            style={{ fontSize: 9, bottom: -28, left: 0, right: 0, textAlign: 'center' }}
          >
            hover to explore
          </motion.p>
        </motion.div>

      </div>
    </section>
  )
}
