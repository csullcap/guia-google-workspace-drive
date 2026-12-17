import type { Practice } from '../../data/practices'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { ScrollStory } from './ScrollStory'

export function PracticeCard({ practice }: { practice: Practice }) {
  const featured = Boolean(practice.story)
  return <article className={`practice ${featured ? 'practice-featured' : ''}`} id={`practica-${practice.id}`}>
    <div className="practice-head">
      <span className="practice-number">{String(practice.id).padStart(2, '0')}</span>
      <div><span className="practice-label">Buena práctica</span><h3>{practice.title}</h3><p className="practice-objective"><b>Objetivo:</b> {practice.objective}</p></div>
    </div>
    {featured ? <ScrollStory practice={practice} /> : <div className="practice-grid">
      <MediaPlaceholder src={practice.image} alt={practice.imageAlt} />
      <div className="practice-content"><p className="practice-summary">{practice.summary}</p><ol>{practice.steps.map((step) => <li key={step}><span aria-hidden="true">✓</span>{step}</li>)}</ol></div>
    </div>}
    {featured && <div className="featured-summary"><p>{practice.summary}</p><ol>{practice.steps.map((step, i) => <li key={step}><span>{i + 1}</span>{step}</li>)}</ol></div>}
    <aside className="tip"><span aria-hidden="true">✦</span><p><b>Consejo clave</b>{practice.tip}</p></aside>
  </article>
}

