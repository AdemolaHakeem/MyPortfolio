'use client'

import { useState }                   from 'react'
import { motion, AnimatePresence }    from 'framer-motion'
import { projects }                   from '@/lib/projects'

export function Work() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => setOpenId(prev => (prev === id ? null : id))

  return (
    <section id="work" className="max-w-[1200px] mx-auto px-14 max-sm:px-6">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center py-7 border-b border-rule"
      >
        <span className="font-mono text-[10px] text-ink-2 tracking-[0.1em] uppercase">Selected work</span>
        <span className="font-mono text-[10px] text-ink-2 tracking-[0.1em] uppercase">2026</span>
      </motion.div>

      {/* Project rows */}
      <div className="border-b border-rule">
        {projects.map((project, i) => {
          const isOpen = openId === project.id

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border-b border-rule last:border-b-0"
            >
              {/* Clickable row header */}
              <button
                onClick={() => toggle(project.id)}
                className="w-full text-left group cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex items-center py-[30px] gap-5">
                  {/* Index */}
                  <span className="font-mono text-[10px] text-ink-2 tracking-[0.08em] min-w-[26px] select-none">
                    0{i + 1}
                  </span>

                  {/* Name */}
                  <h2
                    className={`font-display text-[clamp(22px,3.2vw,40px)] leading-none flex-1 transition-colors duration-200 ${
                      isOpen ? 'text-accent' : 'group-hover:text-accent'
                    }`}
                  >
                    {project.name}
                    {project.active && (
                      <span
                        className="font-mono text-[10px] text-accent border border-accent px-2 py-0.5 rounded-full ml-3 align-middle tracking-[0.04em]"
                        style={{ backgroundColor: 'rgba(27,67,50,0.07)' }}
                      >
                        ● active
                      </span>
                    )}
                    {project.inProgress && (
                      <span
                        className="font-mono text-[10px] text-accent border border-accent px-2 py-0.5 rounded-full ml-3 align-middle tracking-[0.04em]"
                        style={{ backgroundColor: 'rgba(27,67,50,0.07)' }}
                      >
                        ● in progress
                      </span>
                    )}
                  </h2>

                  {/* Year */}
                  <span className="font-mono text-[10px] text-ink-2 tracking-[0.06em] select-none">
                    {project.year}
                  </span>

                  {/* Toggle icon */}
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className={`text-[22px] font-light leading-none w-7 text-center flex-shrink-0 select-none transition-colors duration-200 ${
                      isOpen ? 'text-accent' : 'text-ink-2 group-hover:text-accent'
                    }`}
                  >
                    +
                  </motion.span>
                </div>
              </button>

              {/* Expandable body */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="pb-9 flex max-sm:flex-col gap-[72px] max-sm:gap-5 items-start">
                      {/* Description */}
                      <p className="text-[14px] text-ink-2 leading-[1.75] max-w-[380px] flex-shrink-0">
                        {project.description}
                      </p>

                      {/* Tags + link */}
                      <div className="flex flex-col gap-4 pt-0.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map(tag => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] text-ink-2 border border-rule px-[9px] py-[3px] rounded-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-accent inline-flex items-center gap-1.5 border-b border-transparent hover:border-accent pb-px transition-colors no-underline"
                          onClick={e => e.stopPropagation()}
                        >
                          View project ↗
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
