import Nav from '@/components/Nav'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import SecurityAndArchitecture from '@/components/sections/SecurityAndArchitecture'
import { WritingClient } from '@/components/sections/Writing'
import About from '@/components/sections/About'
import Connect from '@/components/sections/Connect'
import { fetchMediumArticles } from '@/lib/medium'

export const revalidate = 21600

export default async function Page() {
  const articles = await fetchMediumArticles()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <SecurityAndArchitecture />
        <WritingClient articles={articles} />
        <About />
        <Connect />
      </main>
    </>
  )
}
