import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { VideoSection } from './components/sections/VideoSection'
import { IntroductionSection } from './components/sections/IntroductionSection'
import { LearningModules } from './components/sections/LearningModules'
import { QuizSection } from './components/quiz/QuizSection'
import { RecommendationsSection } from './components/sections/RecommendationsSection'
import { ResourcesSection } from './components/sections/ResourcesSection'
import { useReducedMotion } from './hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function App() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
      gsap.from(section, { opacity: 0, y: 36, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 84%', once: true } })
    })
    gsap.to('.reading-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .15 } })
  }, { scope: root, dependencies: [reduced] })

  return <div ref={root}>
    <a className="skip-link" href="#contenido">Saltar al contenido</a><div className="reading-progress" aria-hidden="true" />
    <Header />
    <main id="contenido"><HeroSection /><VideoSection /><IntroductionSection /><LearningModules /><QuizSection /><RecommendationsSection /><ResourcesSection /></main>
    <Footer />
  </div>
}

export default App
