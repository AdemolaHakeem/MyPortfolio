import { Nav }    from '@/components/Nav'
import { Hero }   from '@/components/Hero'
import { Work }   from '@/components/Work'
import { Stack }  from '@/components/Stack'
import { About }  from '@/components/About'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Stack />
        <About />
      </main>
      <Footer />
    </>
  )
}
