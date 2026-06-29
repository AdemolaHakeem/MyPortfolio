'use client'

import { motion } from 'framer-motion'

export function About() {
  return (
    <section id="about" className="max-w-[1200px] mx-auto px-14 max-sm:px-6">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="py-7 border-b border-rule"
      >
        <span className="font-mono text-[10px] text-ink-2 tracking-[0.1em] uppercase">About</span>
      </motion.div>

      {/* Body */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="py-12 border-b border-rule flex max-sm:flex-col gap-20 max-sm:gap-8 items-start"
      >
        <h2 className="font-display text-[32px] leading-[1.15] flex-shrink-0 max-w-[240px] max-sm:max-w-full">
          Builder by
          <br />
          default.{' '}
          <em className="text-ink-2">
            Developer
            <br />
            by trade.
          </em>
        </h2>

        <div className="text-[14px] text-ink-2 leading-[1.8] max-w-[480px] space-y-4">
          <p>
            I&apos;m a full-stack web developer who&apos;s been shipping products since 2023.
            I don&apos;t just write code — I think about what gets built and why. Every
            project I take on starts with a product question, not a technical one.
          </p>
          <p>
            I build across the full stack: from the database schema to the UI
            interactions. I&apos;m comfortable with the messy middle — auth, payments,
            real-time data, and all the plumbing that makes a product actually work.
          </p>
          <p>
            Currently heads-down on{' '}
            <strong className="text-ink font-medium">Tallyng</strong>, and always
            open to interesting problems.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
