import { MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Contact } from './components/Contact'
import { ContactModal } from './components/ContactModal'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Metrics } from './components/Metrics'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { TechStack } from './components/TechStack'
import { CustomCursor } from './components/ui/CustomCursor'

export default function App() {
  const [connectOpen, setConnectOpen] = useState(false)
  const openConnect = useCallback(() => setConnectOpen(true), [])
  const closeConnect = useCallback(() => setConnectOpen(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-jet focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Navbar onConnect={openConnect} />
        <main>
          <Hero />
          <Metrics />
          <Services />
          <Projects />
          <Experience />
          <TechStack />
        </main>
        <Contact />
        <ContactModal open={connectOpen} onClose={closeConnect} />
        <CustomCursor />
      </div>
    </MotionConfig>
  )
}
