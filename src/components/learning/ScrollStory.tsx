import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Practice } from '../../data/practices'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function ScrollStory({ practice }: { practice: Practice }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced || window.matchMedia('(max-width: 899px)').matches) return
    const cards = gsap.utils.toArray<HTMLElement>('.story-step')
    cards.forEach((card, index) => ScrollTrigger.create({
      trigger: card, start: 'top 58%', end: 'bottom 42%', onEnter: () => setActive(index), onEnterBack: () => setActive(index),
    }))
  }, { scope: root, dependencies: [reduced] })

  return <div ref={root} className="scroll-story">
    <div className="story-visual">
      <MediaPlaceholder src={practice.image} alt={practice.imageAlt} />
      <div className={`story-marker marker-${active + 1}`} aria-hidden="true"><span>{active + 1}</span><i /></div>
      <div className="story-status"><span>{String(active + 1).padStart(2, '0')}</span> / {String(practice.story?.length ?? 0).padStart(2, '0')}</div>
    </div>
    <div className="story-steps" role="tablist" aria-label={`Pasos de ${practice.title}`}>
      {practice.story?.map((step, index) => <button type="button" role="tab" aria-selected={active === index} className={`story-step tone-${step.tone} ${active === index ? 'is-active' : ''}`} key={step.title} onClick={() => setActive(index)}>
        <span>{step.label}</span><strong>{step.title}</strong><p>{step.text}</p><i aria-hidden="true">{active === index ? '●' : '○'}</i>
      </button>)}
    </div>
  </div>
}

