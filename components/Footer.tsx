'use client'

import { motion } from 'framer-motion'

export function Footer() {
  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-[1200px] mx-auto px-14 max-sm:px-6 py-9 flex max-sm:flex-col max-sm:gap-6 justify-between items-center border-t border-rule"
    >
      {/* Left: availability + copyright */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
          Available for freelance &amp; collaborations
        </div>
        <span className="font-mono text-[10px] text-ink-2 opacity-40">
          © {new Date().getFullYear()} Ademola Abdulhakeem · Ademola.dev
        </span>
        <div className="flex items-center gap-3.5 mt-1">
          <a
            href="https://github.com/AdemolaHakeem"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-2 hover:text-ink transition-colors duration-200"
            aria-label="GitHub"
          >
            <svg className="w-[14px] h-[14px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>
          <a
            href="https://x.com/maxiihigh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-2 hover:text-ink transition-colors duration-200"
            aria-label="X (formerly Twitter)"
          >
            <svg className="w-[13px] h-[13px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="mailto:demolahakeem001@gmail.com"
            className="text-ink-2 hover:text-ink transition-colors duration-200"
            aria-label="Gmail"
          >
            <svg className="w-[14px] h-[14px] fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </a>
        </div>
      </div>

      {/* Right: CTA */}
      <a
        href="mailto:demolahakeem001@gmail.com"
        className="font-mono text-[12px] text-bg bg-ink border border-ink px-6 py-3 rounded-sm inline-flex items-center gap-2 transition-all duration-200 hover:bg-accent hover:border-accent no-underline"
      >
        get in touch →
      </a>
    </motion.footer>
  )
}
