import type { Metadata } from 'next'
import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Your Name — Web Developer & Product Builder',
  description:
    'Full-stack web developer building marketplaces, SaaS tools, and platforms. CampusShop, Tallyng, HustleHub.',
  openGraph: {
    title: 'Your Name — Web Developer',
    description: 'Full-stack web developer. From zero to live.',
    url: 'https://yourname.dev',
    siteName: 'Your Name',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body
        className={`
          ${instrumentSerif.variable}
          ${inter.variable}
          ${jetbrainsMono.variable}
          bg-bg text-ink font-body
        `}
      >
        {children}
      </body>
    </html>
  )
}
