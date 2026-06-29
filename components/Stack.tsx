'use client'

import { motion } from 'framer-motion'
import { stack }  from '@/lib/stack'

export function Stack() {
  return (
    <section id="stack" className="max-w-[1200px] mx-auto px-14 max-sm:px-6">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center py-7 border-b border-rule"
      >
        <span className="font-mono text-[10px] text-ink-2 tracking-[0.1em] uppercase">Tech stack</span>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="py-10 border-b border-rule space-y-8"
      >
        {stack.map(category => (
          <div key={category.label}>
            <div className="font-mono text-[10px] text-ink-2 tracking-[0.08em] uppercase mb-3">
              {category.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {category.items.map(item => (
                <div
                  key={item}
                  className="font-mono text-[11px] text-ink-2 bg-bg-card border border-rule px-3.5 py-[6px] rounded-sm cursor-default transition-all duration-200 hover:border-ink-2 hover:text-ink hover:bg-bg"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
