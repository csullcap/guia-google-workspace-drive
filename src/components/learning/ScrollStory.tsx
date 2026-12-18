import { useState } from 'react'
import type { Practice } from '../../data/practices'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'

export function ScrollStory({ practice }: { practice: Practice }) {
  const [active, setActive] = useState(0)
  const step = practice.story?.[active]
  const src = step?.capture?.src ?? practice.image
  return <div className="scroll-story">
    <div className="story-steps" role="group" aria-label={`Pasos de ${practice.title}`}>
      {practice.story?.map((step, index) => <button type="button" aria-pressed={active === index} className={`story-step tone-${step.tone} ${active === index ? 'is-active' : ''}`} key={step.title} onClick={() => setActive(index)}>
        <span>{step.label}</span><strong>{step.title}</strong><span className="story-step-description">{step.text}</span><i aria-hidden="true">{active === index ? '●' : '○'}</i>
      </button>)}
    </div>
    <div className="story-visual">
      <p className="story-current" role="status">En la captura · {step?.title}</p>
      <MediaPlaceholder key={src} src={src} alt={step?.capture?.alt ?? practice.imageAlt} highlights={step?.highlights} />
    </div>
  </div>
}

