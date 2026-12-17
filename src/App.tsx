import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { LearningLayout } from './components/layout/LearningLayout'
import { HeroSection } from './components/sections/HeroSection'
import { VideoSection } from './components/sections/VideoSection'
import { IntroductionSection } from './components/sections/IntroductionSection'
import { RecommendationsSection } from './components/sections/RecommendationsSection'
import { ResourcesSection } from './components/sections/ResourcesSection'
import { useReducedMotion } from './hooks/useReducedMotion'
import { modules } from './data/practices'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Route = { view: 'home' | 'module' | 'quiz'; moduleId?: string; section?: string }

function readRoute(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '') || 'inicio'
  const [path, query = ''] = raw.split('?')
  const params = new URLSearchParams(query)
  if (path === 'evaluacion') return { view: 'quiz' }
  if (path.startsWith('modulo/')) {
    const requested = path.split('/')[1]
    const moduleId = modules.some((module) => module.id === requested) ? requested : modules[0].id
    return { view: 'module', moduleId }
  }
  return { view: 'home', section: params.get('seccion') ?? undefined }
}

function Presentation() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
      gsap.from(section, { opacity: 0, y: 36, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 84%', once: true } })
    })
    gsap.to('.reading-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .15 } })
  }, { scope: root, dependencies: [reduced] })

  return <div ref={root}><Header /><main id="contenido"><HeroSection /><VideoSection /><IntroductionSection /><RecommendationsSection /><div id="fuentes"><ResourcesSection /></div></main><Footer /></div>
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  useEffect(() => {
    const update = () => setRoute(readRoute())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (route.view === 'home' && route.section) requestAnimationFrame(() => document.getElementById(route.section!)?.scrollIntoView())
  }, [route])

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a><div className="reading-progress" aria-hidden="true" />
    {route.view === 'home' && <Presentation />}
    {route.view === 'module' && <LearningLayout moduleId={route.moduleId} />}
    {route.view === 'quiz' && <LearningLayout showQuiz />}
  </>
}

export default App
