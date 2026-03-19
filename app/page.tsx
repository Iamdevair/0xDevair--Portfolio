import Nav from '@/components/Nav'
import FloatingBlossoms from '@/components/FloatingBlossoms'
import Hero from '@/components/sections/Hero'
import ProofStrip from '@/components/sections/ProofStrip'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import { WritingClient } from '@/components/sections/Writing'
import Thinking from '@/components/sections/Thinking'
import Vision from '@/components/sections/Vision'
import Connect from '@/components/sections/Connect'
import { fetchMediumArticles } from '@/lib/medium'

// ISR — page revalidates every 6 hours (driven by the shortest external data interval)
export const revalidate = 21600

export default async function Page() {
  // Fetch Medium articles server-side to avoid client-side CORS issues
  const articles = await fetchMediumArticles()

  return (
    <>
      {/* Particle background — fixed, behind everything */}
      <FloatingBlossoms />

      {/* Navigation */}
      <Nav />

      {/* Main content — above particle layer */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <ProofStrip />
        <About />
        <Projects />
        <WritingClient articles={articles} />
        <Thinking />
        <Vision />
        <Connect />
      </main>
    </>
  )
}
